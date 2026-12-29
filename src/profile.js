export const schooling = {
  school: "Super International School, Kanpur",
  results: "Class 12 (PCM) · 93.4% | Class 10 · 94.6%",
};

export const journey = [
  ["May – Jul 2026", "Software Development Engineer Intern", "Room as Home", "I built roommate search and chat, visit scheduling and automated vacancy updates for a platform serving 450+ users. I also developed seven REST endpoints and property analytics across the website, backend and admin panel."],
  ["Aug 2025 – May 2026", "Teaching Assistant", "IIIT Vadodara", "I guided 200+ students through more than 20 lab experiments in physics, digital logic and circuit analysis."],
  ["Aug 2024 – Jan 2025", "Web Development Intern · Co-lead", "IIIT Vadodara", "I co-led development of the Gymkhana portal for 500+ students, building club management and event registration with Next.js and Node.js."],
  ["Aug 2023 – May 2027", "B.Tech in Computer Science and Engineering", "IIIT Vadodara · CPI 8.67/10", "My coursework spans data structures, object-oriented programming, databases, software engineering, computer architecture, AI, machine learning and digital image processing."]
]
export const projects = [
  ["SDE Internship", "Room As Home", "React · Node.js · MongoDB · Socket.IO", "I built roommate search, live chat and property recommendations. I also automated vacancy updates and connected partner scheduling to the admin dashboard for a platform serving 450+ users.", "https://app.roomashome.com"],
  ["Contributor", "AI Code Editor", "Next.js · TypeScript · Monaco Editor · Groq", "I worked on the editor and its AI integration. Developers can describe file changes in plain language, compare versions and roll back edits without touching Git history.", "https://github.com/Arun-Prajapat45/AIcodeEditor"],
  ["Research collaboration", "Signature Forensics", "Python · PyTorch · EfficientNet · FastAPI", "We combined neural image features with texture and edge descriptors to detect forged signatures. Our model achieved 98% verification accuracy on 3,400+ samples from 170 writers.", "https://github.com/rishi12145/signature-forensics"],
  ["Web application", "Student Portal", "JavaScript", "Students can register for the next semester, browse the curriculum and read announcements. Administrators verify fee payments and approve registrations before faculty advisors give final approval.", "https://student-portal01.onrender.com"],
  ["Contributor", "Cache Simulator", "TypeScript · React", "I contributed to an interactive simulator that shows how memory requests move through multiple cache levels. Users can configure each level and compare how replacement policies affect cache performance.", "https://cachesim20.vercel.app"],
  ["Sep 2026", "NexusFlow", "Kafka · Redis · PostgreSQL · Node.js · Docker", "I built a workflow engine that runs jobs concurrently. Services exchange events through Kafka, Redis caches frequently used data and PostgreSQL records each workflow’s state."],
  ["Aug 2026", "Checking AI image captions", "Python · CLIP · DETR · BLIP-2", "Does an image actually contain the objects in its caption? I built a seven-agent system that checks each object against visual evidence and scores how well the caption matches the image."]
]
export const highlights = [
  ["ICVGIP 2025 · IIT Mandi", "Document image forensics", "Co-author", "Benchmarking Deep Learning Approaches for Splicing Forgery Detection in Document Image Preprocessing Pipelines. Presented at the Workshop on Handwritten Document Forensics."],
  ["Sep 2026", "Flipkart GRiD 8.0", "National Semi-Finalist", "I represented IIIT Vadodara in the national semifinals of Flipkart GRiD 8.0."],
  ["Leadership", "Technical Committee", "Member", "I helped organize 10+ events for 200+ participants and mentored 50+ juniors in algorithms, data structures and competitive programming."]
]
export const skills = [
  ["01", "Languages", "", "C++, C, Python, SQL"],
  ["02", "Web development", "", "Node.js, Express.js, React, Next.js, Tailwind CSS, Socket.IO, REST APIs, Full-stack development, Debugging"],
  ["03", "AI & machine learning", "", "PyTorch, Scikit-learn, Pandas, NumPy, Machine learning, Deep learning, Computer vision, Image processing, Document forensics, Prompt engineering, NLP, RAG, Siamese networks, EfficientNet"],
  ["04", "Infrastructure & tools", "", "Apache Kafka, Docker, Git, MongoDB, PostgreSQL, MySQL, Selenium, Vercel, Agile/Scrum"]
]

export const credentials = [
  {
    issuer: "Flipkart", date: "25 Sep 2026", title: "Flipkart GRiD 8.0 · National Semi-Finalist",
    detail: "Received a Certificate of Achievement for reaching the national semifinals of Flipkart GRiD 8.0.",
    src: "/credentials/flipkart-grid.webp"
  },
  {
    issuer: "Amazon", date: "Aug 2026", title: "Amazon ML Summer School",
    detail: "Attended the virtual program on machine learning concepts and applications in July and August 2026.",
    src: "/credentials/amazon.jpeg"
  },
  {
    issuer: "Room As Home", date: "May – Jul 2026", title: "Software Development Engineer Internship",
    detail: "Completed a full-stack internship building production features and debugging the website and app.",
    src: "/credentials/rah.jpeg"
  },
  {
    issuer: "ICVGIP", date: "Dec 2025", title: "Research Authorship · Document Forensics",
    detail: "Co-authored a study comparing deep learning approaches to detecting spliced content in document images. Attended ICVGIP at IIT Mandi.",
    src: "/icvgip.webp", participation: "/credentials/participation.webp"
  },
  {
    issuer: "NVIDIA", date: "Oct 2025", title: "Fundamentals of Deep Learning",
    detail: "Earned NVIDIA’s Certificate of Competency in deep learning.",
    src: "/nvidia.webp", verify: "https://learn.nvidia.com/certificates?id=7nJ7cDLvSeai8fybbZujqg"
  },
  {
    issuer: "ISRO", date: "2026", title: "Bharatiya Antariksh Hackathon",
    detail: "Participated in the hackathon and submitted an idea addressing a space technology challenge.",
    src: "/credentials/isro.jpeg"
  },
  {
    issuer: "IIIT Vadodara · Diu", title: "SAC Website Development Team",
    detail: "Recognized for contributing to the Student Activity Centre website at IIIT Vadodara’s International Campus Diu.",
    src: "/credentials/sac.png"
  },
  {
    issuer: "Udemy", date: "Aug 2024", title: "ChatGPT Prompt Engineering Mastery",
    detail: "Completed Chetan Pujari’s one-hour course on writing prompts for ChatGPT.",
    src: "/credentials/udemy.webp"
  }
]

export const research = {
  title: "Benchmarking Deep Learning Approaches for Splicing Forgery Detection in Document Image Preprocessing Pipelines",
  authors: ["Rishikesh Gopal", "P. Sriya Reddy", "Abhi Trivedi", "Deepika Gupta"],
  venue: "Handwritten Document Forensics Workshop · ICVGIP 2025 · IIT Mandi",
  repo: "https://github.com/rishi12145/Benchmarking-DeepLearning-Splicing-Forgery-Detection",
  paper: "https://github.com/rishi12145/Benchmarking-DeepLearning-Splicing-Forgery-Detection/blob/HEAD/paper/Benchmarking_Deep_Learning_Approaches_for_Splicing_Forgery_Detection_in_Document_Image_Preprocessing_Pipelines%20(2)%20(1).pdf",
  abstract: "Splicing inserts part of one image into another. Can a neural network detect the edit even when the seam is hard to see? We compared three convolutional networks on the same set of authentic and tampered images. DenseNet201 and ResNet50 achieved nearly identical accuracy, but DenseNet201 identified a larger share of tampered images.",
  methodology: "We used 7,000 images from CASIA 2.0, including 5,000 authentic and 2,000 tampered examples. We normalized the images using ImageNet statistics and resized them for each model. We evaluated all three classifiers using five-fold cross-validation with an 80/20 training and test split.",
  architecture: "ResNet50 uses residual connections. InceptionV3 examines features at multiple scales. DenseNet201 passes features from earlier layers to later layers within each dense block, allowing the network to reuse fine visual details.",
  results: [
    { model: "DenseNet201", accuracy: "99.42%", precision: "97.48%", recall: "99.02%", f1: "98.24%", auc: "0.99" },
    { model: "ResNet50", accuracy: "99.40%", precision: "88.80%", recall: "89.80%", f1: "89.30%", auc: "0.90" },
    { model: "InceptionV3", accuracy: "96.20%", precision: "97.80%", recall: "94.40%", f1: "96.10%", auc: "0.94" }
  ]
};
