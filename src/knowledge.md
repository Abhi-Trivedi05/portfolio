# Abhi Trivedi

<!-- Public portfolio facts only. Use ## for each topic and ### for each detail.
Write a short paragraph below a heading. Leave unknown sections empty.
Keep client data, confidential work, passwords and API keys out of this file. -->

## Room As Home

### Summary
Abhi was an SDE intern at Room As Home from May to July 2026. He built roommate search and chat, property recommendations, visit scheduling, automated vacancy updates and analytics for a platform serving 450+ users. His work included seven REST endpoints and features across the website, backend and admin panel.

### Tech stack
The website used React, TypeScript, Vite and Tailwind CSS. The admin panel used React and JavaScript. The backend used Node.js and Express with MongoDB through Mongoose. Abhi used Socket.IO for real-time chat and an in-memory JavaScript Map for recommendation caching.

### Recommendations
Abhi implemented both the ranking logic and the recommendation cards on the property details page. The backend compared listings using factors such as location, property type, price and furnishing. This was a scoring algorithm, not a trained machine learning model.

### Caching implementation
Abhi cached recommendations by property ID in a JavaScript Map. A repeat request within ten minutes could reuse the ranked results. When the property changed, the backend cleared its entry so the next request could recompute recommendations without waiting for the timeout.

### Real-time chat
Roommate chat previously relied on polling. Abhi added Socket.IO updates for incoming messages and inbox refreshes. He checked message IDs before adding a message to prevent duplicates and removed event listeners when switching conversations.

### Backend
Abhi’s résumé records seven REST endpoints and work across 25 backend modules. For property lists, he limited database queries to the fields needed by the interface and enabled response compression. He also added a city lookup so roommate searches suggested cities with active posts.

### Admin tools
Abhi added filters and map-based property previews for moderators, roommate management screens and controls for configuring coin packs. He also connected the website to configurable coin packs.

### Access control
Abhi worked on global property unlock, zero-coin access and free map discovery. The admin panel controlled the setting, the backend cleared cached settings when they changed, and the website adapted the visible actions and prompts. The internship certificate covers May–July 2026. Some related changes were recorded in August, so avoid dating every change to the internship.

### Individual responsibilities
Abhi’s contributions covered the customer website, backend and admin panel. He built the roommate module across all three, connected visiting partners to appointment scheduling, automated vacancy updates and developed both the recommendation algorithm and its interface. He contributed to a team and does not claim sole ownership of the platform.

### Engineering challenge
One challenge was keeping recommendations current while avoiding repeated work. Expiring cached results limited how long they could be reused, while clearing an affected entry on edits handled changes sooner. Abhi has not identified a single hardest challenge.

### Results
The platform served 450+ users. That is the platform audience, not a measured increase caused by Abhi. Caching avoided repeated ranking on cache hits and live messages could appear without waiting for the next poll. No measured latency reduction or conversion improvement is documented.

## AI Code Editor

### Summary
AI Code Editor is a collaborative browser IDE. Developers can edit files, use a terminal and ask an AI assistant to make changes. Dynamic IDE shares the same development history.

### My contribution
Abhi’s commits introduced the editor workspace, drag-and-drop interactions, terminal component and file and repository routes. He also added an early AI chat route and a test script. The later Python agent and rollback system are team features.

### Tech stack
The web app uses Next.js, React, TypeScript, Monaco Editor and xterm. It uses Mongoose for MongoDB data. The team’s Python agent uses LangGraph.

### How it works
The web app sends conversation context and a workspace reference to the agent backend. The agent separates observation, planning, editing and terminal tasks. A version manager stores file content and differences so a previous file version can be restored independently of Git.

## Signature Forensics

### Summary
The research team built a signature comparison system. It checks whether two signatures look consistent with the same writer, using both learned image features and handcrafted descriptors.

### My contribution
Abhi’s visible commit updated the model architecture diagram. His résumé also describes work developing the verification framework and combining image features. The public history does not establish individual ownership of the training code.

### Tech stack
Python, PyTorch, EfficientNet-B0, a Siamese network, PCA, HOG and LBP descriptors, and a FastAPI application.

### How it works
The model combines EfficientNet image features with descriptors for edge directions and local texture. PCA reduces the size of the handcrafted feature vector. Triplet loss trains the model to place matching signatures closer together than nonmatching ones. The system compares the distance between two signatures against a threshold.

### Evaluation
The repository reports 95.2% best validation accuracy. Abhi’s résumé reports 98% verification accuracy and describes 3,400+ samples from 170 writers. The sources do not establish that both numbers use the same split or evaluation method.

## Student Portal

### Summary
Student Portal coordinates semester registration between students, administrators and faculty advisors. Students can also view announcements and curriculum information.

### My contribution
Abhi’s commits cover registration and fee approval routes, student and faculty interfaces, and database models. He also centralized API configuration and worked on deployment and automated checks.

### Tech stack
React and JavaScript on the frontend, Node.js and Express on the backend, and MongoDB with Mongoose. The repository also contains a Dockerfile and a GitHub Actions workflow.

### How it works
Students select courses for a semester. An administrator reviews the fee record before a faculty advisor finalizes registration. Separate records track course selections, fee decisions and faculty approval, so a payment approval alone does not mean enrollment is complete.

## Cache Simulator

### Summary
This interactive tool shows how a memory access travels through multiple levels of CPU cache. It also compares eviction policies using the same types of memory access patterns.

### My contribution
Abhi integrated the cache hierarchy visualization with the latest memory access, adjusted the address input and updated Next.js and Vercel deployment configuration. The simulation engine is a team feature.

### Tech stack
Next.js, React and TypeScript, with Vercel deployment configuration.

### How it works
The simulator compares hit rates for least recently used (LRU), first in first out (FIFO) and random replacement on sequential, random and repeated accesses. LRU evicts the entry unused for the longest time. FIFO evicts the earliest arrival, even if it was just accessed.

## NexusFlow

### Summary
NexusFlow is an event-driven workflow engine for running jobs concurrently. The available evidence comes from Abhi’s résumé.

### My contribution
Abhi designed the workflow platform and integrated asynchronous messaging, caching, persistent workflow state and containerized services.

### Tech stack
Node.js, Apache Kafka, Redis, PostgreSQL and Docker.

### How it works
Kafka carries events between services asynchronously. Redis caches frequently needed data while PostgreSQL stores workflow state. Docker packages the services. The résumé does not document retry policies, delivery guarantees or performance benchmarks.

## Checking AI image captions

### Summary
Abhi’s seven-agent vision-language system checks whether objects mentioned in AI-generated captions are supported by the image. These details come from his résumé.

### My contribution
Abhi designed the multimodal system and built object-level verification and consistency scoring pipelines. He combined retrieval and visual grounding to help explain which claims have supporting evidence.

### Tech stack
Python, CLIP, DETR and BLIP-2. The résumé does not specify the exact responsibilities of all seven agents.

### How it works
The system checks individual object claims against visual evidence and scores cross-modal consistency. For example, if a caption mentions a bicycle, the check asks what evidence in the image supports that word. This illustrates the method and is not a reported test result.

## Career goals
