(function () {
  // Notice configuration list
  // Set "active" to true/false to turn an item on or off globally.
  // In "pages", set boolean flags to control on which pages the notice appears.
  const siteNotices = [
    {
      id: "public-lecture-on-youtube",
      title: "Public lecture on YouTube",
      html: `<p>Watch Prof. Rajeev Alur’s lecture, <a href="https://www.youtube.com/watch?v=YE9-PZGLMk4" target="_blank" rel="noopener noreferrer">Trustworthy AI for Clinical Decision Making</a>, on YouTube.</p>`,
      active: true,
      pages: {
        home: true,
        programme: false,
        participate: false,
        publicLecture: false,
        remembering: false,
      },
    },
      {
          id: "registration-for-the-workshop-is-now-closed",
          title: "Registration for the workshop is now closed",
          html: "If you would like to attend, please send an email to <a href=\"mailto:rncentenary@tifr.res.in\">rncentenary@tifr.res.in</a> with your name and organisational affiliation",
          active: true,
          pages: {
              home: true,
              programme: false,
              participate: false,
              publicLecture: false,
              remembering: false
          }
      },
    {
      id: "accepted-posters",
      title: "Accepted student posters",
      html: `<p>See the <a href="programme.html#accepted-posters">accepted posters section</a> in the workshop programme.</p>`,
      active: true,
      pages: {
        home: true,
        programme: false,
        participate: false,
        publicLecture: false,
        remembering: false,
      },
    },
  ];
  const mountPoint = document.getElementById("notices-mount");
  if (!mountPoint) return;
  // Determine current page key from body data-page or filename
  const currentPage = document.body.getAttribute("data-page") || "home";
  // Filter active notices configured for this specific page (maximum 4)
  const activeNotices = siteNotices
    .filter(function (item) {
      return item.active && item.pages && item.pages[currentPage] === true;
    })
    .slice(0, 4);
  if (activeNotices.length === 0) {
    mountPoint.innerHTML = "";
    return;
  }
  let noticesHTML =
    '<section class="notices-container" aria-labelledby="announcements-heading"><h2 id="announcements-heading" class="announcements-heading">Announcements</h2>';
  activeNotices.forEach(function (notice) {
    noticesHTML += `
            <article class="announcement-banner">
                ${notice.tag ? `<span class="announcement-tag">${notice.tag}</span>` : ""}
                <div class="announcement-content">
                    ${notice.title ? `<h3 class="announcement-title">${notice.title}</h3>` : ""}
                    <div class="announcement-text">${notice.html}</div>
                </div>
            </article>
        `;
  });
  noticesHTML += "</section>";
  mountPoint.innerHTML = noticesHTML;
})();
