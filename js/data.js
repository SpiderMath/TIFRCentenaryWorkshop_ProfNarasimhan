const workshopData = {
  schedule: [
    {
      day: "Thursday, 10 December 2026",
      sessions: [
        {
          time: "09:00 - 09:15",
          title: "Welcome address",
          isBreak: false,
        },
        {
          time: "09:15 - 10:00",
          title: "Algorithms",
          isBreak: false,
          talks: [
            {
              title:
                "From Graphs to (Poly) Matroids: The Utility of the Perspective",
              speakers: ["chandra-chekuri"],
              abstract: "Karger's random contraction algorithm for the global minimum cut in a graph has inspired many developments in graphs and beyond. Karger pointed out that his algorithm can be viewed from a matroidal perspective, through the edges of the graph. From this perspective, cuts, cycles and spanning trees become quotients, circuits and bases of the graphic matroid. Results for graphs then often extend naturally to matroids and polymatroids, and the general setting can lead to simpler, unified algorithms and proofs. I will illustrate this with three recent examples. The first is random contraction for finding minimum quotients in polymatroids, which unifies min-cut algorithms for graphs, hypergraphs and hedgegraphs. The second is a single random deletion algorithm that finds shortest circuits in regular matroids, which covers both minimum cuts and shortest cycles in graphs. The third is approximate min-max theorems and efficient algorithms for packing bases and covering by independent sets in polymatroids. These generalize the classical theorems of Tutte and Nash-Williams on disjoint spanning trees and arboricity.\n\n Based on joint works with several co-authors.",
            },
          ],
        },
        {
          time: "10:00 - 10:30",
          title: "Tea break",
          isBreak: true,
        },
        {
          time: "10:30 - 12:00",
          title: "Algorithms",
          isBreak: false,
          talks: [
            {
              title: "Fair Clustering and Consensus",
              speakers: ["diptarka-chakraborty"],
              abstract:
                "Clustering is a fundamental task in data analysis, but the resulting clusters may not ensure fair representation of different population groups. In this talk, I will discuss a series of works investigating how to incorporate fairness into clustering while preserving the quality of the solution. We first consider the problem ofmodifying an existing clustering to ensure proportional representation of different groups while making minimal changes. We explore the computational challenges of this problem and develop efficient approximation algorithms, extending from two groups to arbitrarily many groups. Building on these results, we study how to combine multiple clusterings into a single fair consensus. Finally, we investigate how to achieve fair consensus efficiently in large-scale settings where clusterings arrive sequentially, and memory is limited.",
            },
            {
              title:
                "Time Series As A Unit Square: Towards a Compute Efficient Foundation Model",
              speakers: ["devavrat-shah"],
              abstract:
                "A Time Series Foundation Model (TSFM) takes in-context time series input to produce a forecast for it. Generic TSFM achieves this by embedding input time series using encoding map and applying a decoding map to produce forecast, where encoding-decoding maps are learnt using pre-training data. The choice of architecture, pre-training data utilized determine the out-of-sample model performance. Existing TSFMs typically require a rich pre-training dataset with large architecture leading to compute intensive training as well as inference. In this work, we are motivated to develop a compute efficient architecture for TSFM without sacrificing performance. Towards that, we introduce an embedding of time series that maps them, in a lossless manner, to a unit square (i.e [0, 1]^2) or equivalently a 2D image: it's intuitive and simple, i.e. computationally straightforward; it's universal, i.e. does not depend on any training data and works for any time series. With this embedding, we introduce an architecture where time series foundation model naturally maps to traditional supervised learning problem. The architecture has flexibility, in addition, of combining any of the existing models to produce a TSFM that is computationally efficient without sacrificing performance. The model architecture also provides ability to tradeoff accuracy with compute cost of inference. We evaluate its performance in terms of forecasting accuracy as well as computational cost and compare with respect to an existing pre-trained TSFM to conclude that it achieves computational efficiency without sacrificing performance.",
              // bio: "Devavrat Shah is an Andrew (1956) and Erna Viterbi Professor of Electrical Engineering and Computer Science at MIT. In 2013, he co-founded AI start-up Celect (part of Nike) to help retailers with allocation and fulfillment. In 2019, he is co-founder of Ikigai Labs.",
            },
          ],
        },
        {
          time: "12:00 - 13:30",
          title: "Lunch",
          isBreak: true,
        },
        {
          time: "13:30 - 16:00",
          title: "Commemorative session on Prof. Narasimhan",
          isBreak: false,
        },
        {
          time: "16:00 - 17:30",
          title: "Student poster session and tea break",
          titleUrl: "#accepted-posters",
          isBreak: false,
        },
        {
          time: "17:30 - 19:00",
          title: "2026 Prof. R. Narasimhan Memorial Lecture: Trustworthy AI for Clinical Decision Making",
          speakers: ["rajeev-alur"],
          publicLectureUrl: "public-lecture.html",
          abstract:
            "Recent advances in machine learning have led to novel AI-based solutions to challenging computational problems of societal importance. Yet, the state-of-the-art models do not provide reliable explanations of how they make decisions, and can make occasional mistakes on even simple problems. The resulting lack of assurance and trust are obstacles to their adoption in high stakes applications such as clinical decision making. In this talk, I will first explain the problem of forecasting impending cardiac arrest by monitoring ECG signals for in-hospital patients. Then I will discuss both exciting recent advances and remaining challenges in developing an AI-based solution that clinicians can trust and deploy.",
          isBreak: false,
        },
        {
          time: "19:30 - 21:30",
          title: "Workshop banquet",
          isBreak: true,
        },

      ],
    },
    {
      day: "Friday, 11 December 2026",
      sessions: [
        {
          time: "09:15 - 10:00",
          title: "Complexity and Quantum Computation",
          isBreak: false,
          talks: [
            {
              title:
                "Multipartition Communication Complexity and Algebraic Complexity",
              speakers: ["srikanth-srinivasan"],
              abstract:
                "The classical model of communication complexity, introduced by Yao, has been an object of intense study over the years with many applications to complexity theory, including circuit complexity, proof complexity, extended formulations and so on. I will define a relatively understudied version of this communication model called Multipartition communication complexity, which was introduced in work of Duriš, Hromkovič, Jukna, Sauerhoff, and Schnitger. Using a suitable lower bound for this model, we can derive a nearly optimal monotone vs. non-monotone separation for algebraic circuits, which I will sketch. Joint work with Cavalar, Fabris, Mukhopadhyay and Yehudayoff.",
              // bio: "Srikanth Srinivasan received his PhD in 2011 from IMSc in Chennai, where he was advised by V Arvind. He is on the faculty at the computer science department (DIKU) at the University of Copenhagen after having spent time at IAS, DIMACS, IIT Bombay (Mathematics dept) and Aarhus University. His research interests span all of theoretical computer science in theory but in practice are limited to complexity theory and adjacent areas.",
            },
          ],
        },
        {
          time: "10:00 - 10:30",
          title: "Break",
          isBreak: true,
        },
        {
          time: "10:30 - 12:00",
          title: "Complexity and Quantum Computation",
          isBreak: false,
          talks: [
            {
              title:
                "A Deterministic Parallel Algorithm for Bipartite Matching",
              speakers: ["rohit-gurjar"],
              abstract:
                "The bipartite matching problem is one of the most extensively studied problems in algorithms and complexity theory. Beyond numerous practical applications such as assigning suitable tasks to machines, its study has led to several influential ideas in the field. In this talk, we will review the history of the problem from the perspective of parallel algorithms and present a recent result that gives the first deterministic parallel algorithm for it, settling a question that had remained open for more than four decades.\n\nBased on joint work with Abhranil Chatterjee, Sumanta Ghosh, Roshan Raj, and Thomas Thierauf.",
              // bio: "Rohit Gurjar is a faculty member in the CSE department at IIT Bombay since 2018. His research interests center on theoretical computer science, specifically Computational Complexity, Derandomization, Polyhedral Combinatorics, and Parallel Complexity. In particular, he has worked on the polynomial identity testing, bipartite matching and related combinatorial problems. Before joining IITB, he did his postdocs at the University of Ulm (Germany), Tel Aviv University (Israel), and Caltech (USA), and obtained his Ph.D. from IIT Kanpur.",
            },
            {
              title:
                "Quantum Walks: From Algorithms to Building Quantum Computers",
              speakers: ["cm-chandrashekar"],
              abstract:
                "Random walks are among the most versatile tools in computer science, underlying algorithms for search, sampling, graph analysis and optimisation. Their quantum counterpart, the quantum walk, replaces probabilities with amplitudes that interfere. The walker spreads quadratically faster than a classical one, and this simple change has far-reaching consequences.\n\nThis talk introduces quantum walks from first principles and follows them through three roles. First, as an algorithmic tool: quantum walks give speed-ups for search and for problems on graphs and offer a natural way to rank nodes in networks. Second, as a simulator of nature: with suitably engineered walks we can reproduce the dynamics of relativistic particles, neutrino oscillations and energy transport in complex systems, turning a quantum computer into a programmable laboratory. Third, as a primitive for computer architecture: I will describe our framework showing that discrete-time quantum walks alone suffice for universal quantum computation, so a quantum computer can be designed as a walk on a suitably chosen graph. \n\nI will conclude by showing how we realised this architecture experimentally, encoding qubits in photons to demonstrate universal gates, multi-qubit entanglement and small algorithms on a six-qubit photonic processor.",
            },
          ],
        },
        {
          time: "12:00 - 14:00",
          title: "Lunch",
          isBreak: true,
        },
        {
          time: "14:00 - 15:30",
          title: "AI and ML",
          isBreak: false,
          talks: [
            {
              title: "Measuring Oral Reading Fluency at Scale",
              speakers: ["preeti-rao"],
              abstract:
                "Foundational literacy and numeracy are the cornerstones of India's New Education Policy (NEP 2020) which also recommends competency-based learning where assessments play a critical role. A key indicator of reading ability is oral reading fluency (ORF), traditionally used to evaluate critical literacy proficiencies including language understanding. Given the time and resource intensive nature of such assessment, it is of interest to automate the measurement of reading fluency.  We discuss the considerations that arise in view of speech processing paradigms that range from knowledge-based feature engineering to deep learning from labeled data. In the case of automated educational assessments, both, prediction performance and the interpretability of outcomes, are critical. We present a journey through field data collection, computational modeling of pedagogical rubrics and working around limitations of state-of-the-art algorithms in the real world to achieve an objective and reliable implementation of ORF measurement at scale. The TARA system, developed at IIT Bombay, was endorsed last year by the Ministry of Education for country-wide deployment of foundational literacy assessment. (<a href=\"https://www.youtube.com/watch?v=VrfrgS9JK_Q\" target=\"_blank\" rel=\"noopener noreferrer\">YouTube Link</a>)",
            },
            {
              title: "Teaching AI Models What You Really Want Them to Learn",
              speakers: ["aditya-gopalan"],
              abstract:
                "AI models are typically trained through supervised learning, using examples of desired responses, and through reinforcement learning, using rewards for attempted responses. When absolute rewards are unavailable, comparisons between responses can be used to learn a reward signal for reinforcement learning. Popular direct preference methods simplify this process by training on the comparisons themselves. This talk examines how mismatches between training assumptions and model capabilities can cause unexpected behaviour, e.g., ultimately favouring responses that are actually preferred less, and how to address these issues. It then turns to reinforcement learning with absolute rewards, showing why uncertainty in those rewards matters for the risk of making a model worse. Drawing on theory and experiments with language models, we will present methods that address model mismatch and account for reward uncertainty. Together, these findings highlight how careful treatment of model limitations and uncertain feedback can help make AI alignment more reliable, in the broader challenge of aligning AI systems reliably with human goals. (Joint work with Sayak Ray Chowdhury, Debangshu Banerjee, Kintan Saha)",
            },
          ],
        },
        {
          time: "15:30 - 16:00",
          title: "Tea break",
          isBreak: true,
        },
        {
          time: "16:00 - 16:45",
          title: "AI and ML",
          isBreak: false,
          talks: [
            {
              title: "Human Ability in the Presence of AI Assistance",
              speakers: ["nisheeth-vishnoi"],
              abstract: "How do human and AI abilities jointly shape decisions about when and how to delegate tasks to AI, and how do these decisions, in turn, affect human ability over time? In this talk, I will present two mathematical models to study these questions.",
            },
          ],
        },
      ],
    },
  ],
  speakers: [
    {
      anchor: "rajeev-alur",
      name: "Rajeev Alur",
      affiliation: "University of Pennsylvania",
      image: "assets/rajeev-alur.webp",
      website: "https://www.cis.upenn.edu/~alur/",
    },
    {
      anchor: "diptarka-chakraborty",
      name: "Diptarka Chakraborty",
      affiliation: "National University of Singapore",
      image: "assets/diptarka-chakraborty.webp",
      website: "https://sites.google.com/view/diptarka",
    },
    {
      anchor: "chandra-chekuri",
      name: "Chandra Chekuri",
      affiliation: "University of Illinois Urbana-Champaign",
      image: "assets/chandra-chekuri.webp",
      website: "https://chekuri.cs.illinois.edu/",
    },
    {
      anchor: "aditya-gopalan",
      name: "Aditya Gopalan",
      affiliation: "Indian Institute of Science, Bengaluru",
      image: "assets/aditya-gopalan.webp",
      website: "https://ece.iisc.ac.in/~aditya/",
    },
    {
      anchor: "preeti-rao",
      name: "Preeti Rao",
      affiliation: "Indian Institute of Technology Bombay",
      image: "assets/preeti-rao.webp",
      website: "https://www.ee.iitb.ac.in/people/faculty/preeti-rao/",
    },
    {
      anchor: "devavrat-shah",
      name: "Devavrat Shah",
      affiliation: "Massachusetts Institute of Technology",
      image: "assets/devavrat-shah.webp",
      website: "https://devavrat.mit.edu/",
    },
    {
      anchor: "cm-chandrashekar",
      name: "C M Chandrashekar",
      affiliation: "Institute of Mathematical Sciences / TIFR",
      image: "assets/cm-chandrashekar.webp",
      website: "https://www.imsc.res.in/~chandru/",
    },
    {
      anchor: "srikanth-srinivasan",
      name: "Srikanth Srinivasan",
      affiliation: "University of Copenhagen",
      image: "assets/srikanth-srinivasan.webp",
      website: "https://srikanth-srinivasan.bitbucket.io/",
    },
    {
      anchor: "rohit-gurjar",
      name: "Rohit Gurjar",
      affiliation: "Indian Institute of Technology Bombay",
      image: "assets/rohit-gurjar.webp",
      website: "https://www.cse.iitb.ac.in/~rgurjar/",
    },
    {
      anchor: "nisheeth-vishnoi",
      name: "Nisheeth Vishnoi",
      affiliation: "Yale University",
      image: "assets/nisheeth-vishnoi.webp",
      website: "https://www.cs.yale.edu/homes/vishnoi/",
    },
  ],
  sponsors: [
    {
      name: "The Professor R. Narasimhan Endowment",
      logo: "",
      logoDark: "",
      url: "https://www.tifr.res.in/endowment/prof-r-narasimhan-lecture-award.htm",
      subtitle:
        "Established by the family of Prof. R. Narasimhan and The Bharat Family Fund",
    },
    {
      name: "Tata Consultancy Services",
      logo: "assets/TCS-logo-black.svg",
      logoDark: "assets/TCS-logo-white.svg",
      url: "https://www.tcs.com/",
      subtitle: "",
    },
  ],
};
