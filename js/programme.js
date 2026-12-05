(function () {
    const scheduleMount = document.getElementById("schedule-mount");
    const speakersMount = document.getElementById("speakers-mount");
    const postersMount = document.getElementById("posters-mount");

    async function loadPosters(tableBody) {
        const fallback = tableBody.querySelector(".poster-list-empty");
        const source = fallback.querySelector("a");
        function renderPosters(posters) {
            const rows = posters.map(function ({ title, presenter, affiliation }, index) {
                const row = document.createElement("tr");
                row.insertCell().textContent = String(index + 1);
                for (const value of [title, presenter, affiliation]) {
                    if (typeof value !== "string") throw new TypeError("Invalid poster entry");
                    row.insertCell().textContent = value;
                }
                return row;
            });

            if (rows.length) {
                tableBody.replaceChildren(...rows);
            } else {
                fallback.textContent = "No accepted posters are listed yet.";
            }
        }

        if (window.location.protocol === "file:") {
            const picker = fallback.querySelector(".poster-file-picker");
            const input = picker.querySelector("input");
            const status = picker.querySelector('[role="status"]');
            source.hidden = true;
            picker.hidden = false;
            input.addEventListener("change", async function () {
                const file = input.files[0];
                if (!file) return;
                input.disabled = true;
                try {
                    renderPosters(JSON.parse(await file.text()));
                } catch {
                    status.textContent = "Could not read this poster list. Choose a valid posters.json file.";
                    input.value = "";
                } finally {
                    input.disabled = false;
                }
            });
            return;
        }

        try {
            const response = await fetch(source.href);
            if (!response.ok) throw new Error("Could not load the accepted posters");
            renderPosters(await response.json());
        } catch {
            source.before("The poster list could not be displayed. ");
        }
    }

    if (postersMount) loadPosters(postersMount);

    if (!scheduleMount || !speakersMount || typeof workshopData === "undefined") {
        return;
    }

    // 1. Build a quick lookup map of speakers by anchor
    const speakerMap = {};
    workshopData.speakers.forEach(function (sp) {
        speakerMap[sp.anchor] = sp;
    });

    // Helper: Resolves anchors to linked names, or prints raw text if not in directory
    function renderSpeakerLine(item, cssClass) {
        // Collect speakers into a flat array whether defined as 'speakers' or legacy 'speaker'
        let rawList = [];
        if (Array.isArray(item.speakers)) {
            rawList = item.speakers;
        } else if (item.speaker) {
            rawList = [item.anchor || item.speaker];
        }

        if (rawList.length === 0) {
            return "";
        }

        const renderedSpeakers = rawList.map(function (identifier) {
            // Check if the identifier matches an anchor in our directory
            if (speakerMap[identifier]) {
                const sp = speakerMap[identifier];
                return `<a href="#speaker-${sp.anchor}" class="speaker-jump-link">${sp.name}</a>`;
            }
            // Otherwise, treat it as a plain name string
            return identifier;
        });

        const label = renderedSpeakers.length > 1 ? "Speakers" : "Speaker";
        return `<div class="${cssClass}">${label}: ${renderedSpeakers.join(", ")}</div>`;
    }

    function renderAbstract(abstract, id) {
        if (!abstract || abstract.trim() === "") {
            return { toggle: "", body: "" };
        }

        return {
            toggle: `
                <button type="button" class="abstract-toggle" aria-expanded="false" aria-controls="${id}">
                    Abstract
                    <svg width="0.8em" height="0.8em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                        <path d="m2 5 6 6 6-6" />
                    </svg>
                </button>
            `,
            body: `<div id="${id}" class="abstract-drawer" hidden><div class="subtalk-abstract-body">${abstract}</div></div>`,
        };
    }

    // 2. Render Timetable Schedule
    let scheduleHTML = "";
    workshopData.schedule.forEach(function (dayGroup, dayIndex) {
        scheduleHTML += `
            <div class="day-group">
                <div class="day-title">${dayGroup.day}</div>
                <table class="timetable">
                    <tbody>
        `;

        dayGroup.sessions.forEach(function (session, sessionIndex) {
            const rowClass = session.isBreak ? ' class="break-row"' : "";
            const sessionSpeakerLine = renderSpeakerLine(session, "timetable-speaker");
            const sessionAbstractId = `abstract-${dayIndex}-${sessionIndex}`;
            const sessionAbstract = renderAbstract(session.publicLectureUrl ? "" : session.abstract, sessionAbstractId);
            let sessionTitle = session.title;
            if (session.publicLectureUrl) {
                sessionTitle = `<a class="lecture-title-link" href="${session.publicLectureUrl}">
                    ${session.title}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                        <path d="M15 3h6v6M10 14 21 3" />
                        <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
                    </svg>
                </a>`;
            } else if (session.titleUrl) {
                sessionTitle = `<a href="${session.titleUrl}">${session.title}</a>`;
            }

            let talksHTML = "";
            if (session.talks && session.talks.length > 0) {
                talksHTML += '<div class="subtalks-list">';
                session.talks.forEach(function (talk, talkIndex) {
                    const talkSpeaker = renderSpeakerLine(talk, "subtalk-speaker");
                    const talkAbstract = renderAbstract(talk.abstract, `${sessionAbstractId}-${talkIndex}`);

                    let bioBlock = "";
                    if (talk.bio && talk.bio.trim() !== "") {
                        bioBlock = `
                            <div class="subtalk-bio-body"><strong>Bio:</strong> ${talk.bio}</div>
                        `;
                    }

                    talksHTML += `
                        <div class="subtalk-item">
                            <div class="subtalk-title"><strong>${talk.title}</strong> ${talkAbstract.toggle}</div>
                            ${talkSpeaker}
                            ${talkAbstract.body}
                            ${bioBlock}
                        </div>
                    `;
                });
                talksHTML += '</div>';
            }

            scheduleHTML += `
                <tr${rowClass}>
                    <td class="timetable-time">${session.time || ""}</td>
                    <td class="timetable-content">
                        <div class="timetable-title${session.talks && session.talks.length ? ' umbrella-title' : ''}">${sessionTitle} ${sessionAbstract.toggle}</div>
                        ${sessionSpeakerLine}
                        ${sessionAbstract.body}
                        ${talksHTML}
                    </td>
                </tr>
            `;
        });

        scheduleHTML += `
                    </tbody>
                </table>
            </div>
        `;
    });
    scheduleMount.innerHTML = scheduleHTML;

    scheduleMount.addEventListener("click", function (event) {
        const toggle = event.target.closest(".abstract-toggle");
        if (!toggle) return;

        const body = document.getElementById(toggle.getAttribute("aria-controls"));
        const expanded = toggle.getAttribute("aria-expanded") !== "true";
        toggle.setAttribute("aria-expanded", expanded);

        if (!body.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            body.hidden = !expanded;
            return;
        }

        const running = body.getAnimations()[0];
        if (running) {
            running.reverse();
            return;
        }

        body.hidden = false;
        const animation = body.animate(
            [
                { height: "0px", opacity: 0 },
                { height: `${body.getBoundingClientRect().height}px`, opacity: 1 },
            ],
            { duration: 150, easing: "ease-in-out", direction: expanded ? "normal" : "reverse" },
        );
        animation.onfinish = function () {
            body.hidden = toggle.getAttribute("aria-expanded") === "false";
        };
    });

    // 3. Render Confirmed Speakers Directory
    let speakersHTML = "";
    workshopData.speakers.forEach(function (sp) {
        let websitePill = "";
        if (sp.website && sp.website.trim() !== "") {
            websitePill = `
                <a href="${sp.website}" class="speaker-web-pill" target="_blank" rel="noopener noreferrer" aria-label="Visit academic webpage of ${sp.name}">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                    <span>Webpage</span>
                </a>
            `;
        }

        speakersHTML += `
            <article id="speaker-${sp.anchor}" class="speaker-card">
                <img class="speaker-photo" src="${sp.image}" alt="Photo of ${sp.name}" loading="lazy">
                <div class="speaker-name">${sp.name}</div>
                <div class="speaker-affiliation">${sp.affiliation}</div>
                ${websitePill}
            </article>
        `;
    });
    speakersMount.innerHTML = speakersHTML;

    // 4. Highlight speaker card when clicked from schedule
    document.addEventListener("click", function (event) {
        const link = event.target.closest(".speaker-jump-link");
        if (!link) return;

        const targetId = link.getAttribute("href").substring(1);
        const targetCard = document.getElementById(targetId);

        if (targetCard) {
            event.preventDefault();
            window.history.pushState(null, "", link.getAttribute("href"));

            document.querySelectorAll(".speaker-card.highlighted").forEach(function (card) {
                card.classList.remove("highlighted");
            });

            targetCard.classList.add("highlighted");
            targetCard.scrollIntoView({ behavior: "smooth", block: "center" });

            setTimeout(function () {
                targetCard.classList.remove("highlighted");
            }, 2500);
        }
    });
})();
