const SKILL_RESOURCES = {
  JavaScript: {
    description: 'Core language for web development. Master modern ES6+ syntax, async/await, and the event loop.',
    resources: [
      { title: 'JavaScript.info — modern tutorial', url: 'https://javascript.info/', type: 'tutorial' },
      { title: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', type: 'docs' },
      { title: 'You Don\'t Know JS (book series)', url: 'https://github.com/getify/You-Dont-Know-JS', type: 'book' },
    ],
  },
  TypeScript: {
    description: 'Typed superset of JavaScript. Adds compile-time safety and better IDE support.',
    resources: [
      { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html', type: 'docs' },
      { title: 'Total TypeScript (Matt Pocock)', url: 'https://www.totaltypescript.com/', type: 'course' },
    ],
  },
  Python: {
    description: 'Versatile language widely used in backend, data science, and ML.',
    resources: [
      { title: 'Official Python Tutorial', url: 'https://docs.python.org/3/tutorial/', type: 'docs' },
      { title: 'Real Python', url: 'https://realpython.com/', type: 'tutorial' },
    ],
  },
  Java: {
    description: 'Strongly typed, object-oriented language popular in enterprise backends.',
    resources: [
      { title: 'Oracle Java Tutorials', url: 'https://docs.oracle.com/javase/tutorial/', type: 'docs' },
      { title: 'Baeldung', url: 'https://www.baeldung.com/', type: 'tutorial' },
    ],
  },
  Go: {
    description: 'Compiled language designed for concurrent backends and CLI tools.',
    resources: [
      { title: 'A Tour of Go', url: 'https://go.dev/tour/', type: 'tutorial' },
      { title: 'Go by Example', url: 'https://gobyexample.com/', type: 'tutorial' },
    ],
  },
  Rust: {
    description: 'Systems language with memory safety guarantees and zero-cost abstractions.',
    resources: [
      { title: 'The Rust Book', url: 'https://doc.rust-lang.org/book/', type: 'book' },
      { title: 'Rustlings exercises', url: 'https://github.com/rust-lang/rustlings', type: 'practice' },
    ],
  },
  React: {
    description: 'Component-based UI library. Focus on hooks, state management, and rendering performance.',
    resources: [
      { title: 'React Official Docs', url: 'https://react.dev/learn', type: 'docs' },
      { title: 'Epic React (Kent C. Dodds)', url: 'https://epicreact.dev/', type: 'course' },
    ],
  },
  'React.js': {
    description: 'Component-based UI library. Focus on hooks, state management, and rendering performance.',
    resources: [
      { title: 'React Official Docs', url: 'https://react.dev/learn', type: 'docs' },
    ],
  },
  'Next.js': {
    description: 'React framework with SSR, routing, and full-stack capabilities out of the box.',
    resources: [
      { title: 'Next.js Learn', url: 'https://nextjs.org/learn', type: 'course' },
      { title: 'Next.js Docs', url: 'https://nextjs.org/docs', type: 'docs' },
    ],
  },
  Vue: {
    description: 'Progressive frontend framework with gentle learning curve.',
    resources: [
      { title: 'Vue.js Guide', url: 'https://vuejs.org/guide/introduction.html', type: 'docs' },
    ],
  },
  'Vue.js': {
    description: 'Progressive frontend framework with gentle learning curve.',
    resources: [
      { title: 'Vue.js Guide', url: 'https://vuejs.org/guide/introduction.html', type: 'docs' },
    ],
  },
  Angular: {
    description: 'Opinionated TypeScript-first framework for large frontend apps.',
    resources: [
      { title: 'Angular Tutorial', url: 'https://angular.dev/tutorials', type: 'tutorial' },
    ],
  },
  Svelte: {
    description: 'Compiler-based frontend framework with minimal runtime overhead.',
    resources: [
      { title: 'Svelte Tutorial', url: 'https://svelte.dev/tutorial', type: 'tutorial' },
    ],
  },
  Redux: {
    description: 'Predictable state container. Modern projects often use Redux Toolkit.',
    resources: [
      { title: 'Redux Toolkit Quick Start', url: 'https://redux-toolkit.js.org/tutorials/quick-start', type: 'docs' },
    ],
  },
  Tailwind: {
    description: 'Utility-first CSS framework. Speed up styling without writing custom CSS.',
    resources: [
      { title: 'Tailwind CSS Docs', url: 'https://tailwindcss.com/docs', type: 'docs' },
    ],
  },
  'Node.js': {
    description: 'JavaScript runtime for backend. Master the event loop, streams, and npm ecosystem.',
    resources: [
      { title: 'Node.js Official Docs', url: 'https://nodejs.org/en/learn', type: 'docs' },
      { title: 'Node.js Design Patterns (book)', url: 'https://www.nodejsdesignpatterns.com/', type: 'book' },
    ],
  },
  Express: {
    description: 'Minimal Node.js web framework. Foundation for many real-world backends.',
    resources: [
      { title: 'Express Guide', url: 'https://expressjs.com/en/guide/routing.html', type: 'docs' },
    ],
  },
  NestJS: {
    description: 'Opinionated Node.js framework with Angular-like architecture and TypeScript-first design.',
    resources: [
      { title: 'NestJS Docs', url: 'https://docs.nestjs.com/', type: 'docs' },
    ],
  },
  Django: {
    description: 'Batteries-included Python web framework with ORM, admin, and auth built in.',
    resources: [
      { title: 'Django Tutorial', url: 'https://docs.djangoproject.com/en/stable/intro/tutorial01/', type: 'tutorial' },
    ],
  },
  Flask: {
    description: 'Lightweight Python web framework — minimal core with extensions.',
    resources: [
      { title: 'Flask Tutorial', url: 'https://flask.palletsprojects.com/tutorial/', type: 'tutorial' },
    ],
  },
  FastAPI: {
    description: 'Modern Python framework for fast APIs with automatic OpenAPI docs.',
    resources: [
      { title: 'FastAPI Tutorial', url: 'https://fastapi.tiangolo.com/tutorial/', type: 'tutorial' },
    ],
  },
  Spring: {
    description: 'Dominant Java framework for enterprise backends. Learn Spring Boot first.',
    resources: [
      { title: 'Spring Boot Guides', url: 'https://spring.io/guides', type: 'tutorial' },
    ],
  },
  GraphQL: {
    description: 'Query language for APIs. Lets clients request exactly the data they need.',
    resources: [
      { title: 'How to GraphQL', url: 'https://www.howtographql.com/', type: 'tutorial' },
      { title: 'Apollo Docs', url: 'https://www.apollographql.com/docs/', type: 'docs' },
    ],
  },
  REST: {
    description: 'Architectural style for HTTP APIs. Master verbs, status codes, and resource design.',
    resources: [
      { title: 'REST API Tutorial', url: 'https://restfulapi.net/', type: 'tutorial' },
    ],
  },
  gRPC: {
    description: 'High-performance RPC framework using Protocol Buffers. Common in microservices.',
    resources: [
      { title: 'gRPC Docs', url: 'https://grpc.io/docs/', type: 'docs' },
    ],
  },
  MongoDB: {
    description: 'Document-oriented NoSQL database. Practice schema design and aggregation pipelines.',
    resources: [
      { title: 'MongoDB University (free)', url: 'https://learn.mongodb.com/', type: 'course' },
    ],
  },
  PostgreSQL: {
    description: 'Powerful relational database with advanced features (JSONB, CTEs, window functions).',
    resources: [
      { title: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com/', type: 'tutorial' },
    ],
  },
  Postgres: {
    description: 'Powerful relational database with advanced features (JSONB, CTEs, window functions).',
    resources: [
      { title: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com/', type: 'tutorial' },
    ],
  },
  MySQL: {
    description: 'Popular open-source relational database. Widely used in web applications.',
    resources: [
      { title: 'MySQL Tutorial', url: 'https://www.mysqltutorial.org/', type: 'tutorial' },
    ],
  },
  Redis: {
    description: 'In-memory data store. Common uses: caching, sessions, pub/sub, rate limiting.',
    resources: [
      { title: 'Redis University', url: 'https://university.redis.com/', type: 'course' },
    ],
  },
  SQL: {
    description: 'Universal query language for relational databases. Master joins, indexes, and aggregations.',
    resources: [
      { title: 'SQLBolt — interactive lessons', url: 'https://sqlbolt.com/', type: 'tutorial' },
      { title: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/', type: 'tutorial' },
    ],
  },
  Elasticsearch: {
    description: 'Distributed search and analytics engine. Useful for full-text search and observability.',
    resources: [
      { title: 'Elasticsearch Guide', url: 'https://www.elastic.co/guide/en/elasticsearch/reference/current/index.html', type: 'docs' },
    ],
  },
  AWS: {
    description: 'Leading cloud provider. Start with EC2, S3, IAM, Lambda, and RDS.',
    resources: [
      { title: 'AWS Skill Builder', url: 'https://skillbuilder.aws/', type: 'course' },
      { title: 'AWS Cloud Practitioner cert', url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/', type: 'cert' },
    ],
  },
  Azure: {
    description: 'Microsoft\'s cloud platform. Strong enterprise integration.',
    resources: [
      { title: 'Microsoft Learn — Azure', url: 'https://learn.microsoft.com/training/azure/', type: 'course' },
    ],
  },
  GCP: {
    description: 'Google Cloud Platform. Strong in data, ML, and Kubernetes.',
    resources: [
      { title: 'Google Cloud Skills Boost', url: 'https://www.cloudskillsboost.google/', type: 'course' },
    ],
  },
  Docker: {
    description: 'Container runtime. Learn images, volumes, networks, and docker-compose.',
    resources: [
      { title: 'Docker Get Started', url: 'https://docs.docker.com/get-started/', type: 'tutorial' },
      { title: 'Play with Docker', url: 'https://labs.play-with-docker.com/', type: 'practice' },
    ],
  },
  Kubernetes: {
    description: 'Container orchestration. Master pods, services, deployments, and Helm.',
    resources: [
      { title: 'Kubernetes Basics', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', type: 'tutorial' },
      { title: 'KodeKloud K8s Course', url: 'https://kodekloud.com/courses/', type: 'course' },
    ],
  },
  'CI/CD': {
    description: 'Continuous Integration and Delivery. Automate testing and deployment pipelines.',
    resources: [
      { title: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions', type: 'docs' },
    ],
  },
  'GitHub Actions': {
    description: 'Native CI/CD for GitHub. Workflows defined in YAML, huge marketplace of actions.',
    resources: [
      { title: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions', type: 'docs' },
    ],
  },
  Jenkins: {
    description: 'Veteran CI/CD server. Powerful but complex; common in enterprise.',
    resources: [
      { title: 'Jenkins Handbook', url: 'https://www.jenkins.io/doc/book/', type: 'docs' },
    ],
  },
  Terraform: {
    description: 'Infrastructure as Code tool. Define cloud resources declaratively in HCL.',
    resources: [
      { title: 'HashiCorp Learn — Terraform', url: 'https://developer.hashicorp.com/terraform/tutorials', type: 'tutorial' },
    ],
  },
  Linux: {
    description: 'Foundation of most servers. Master the shell, file permissions, processes, and systemd.',
    resources: [
      { title: 'Linux Journey', url: 'https://linuxjourney.com/', type: 'tutorial' },
      { title: 'The Linux Command Line (book)', url: 'https://linuxcommand.org/tlcl.php', type: 'book' },
    ],
  },
  Bash: {
    description: 'Scripting language for Linux/Unix shells. Essential for automation and ops.',
    resources: [
      { title: 'Bash Scripting Tutorial', url: 'https://linuxconfig.org/bash-scripting-tutorial', type: 'tutorial' },
    ],
  },
  Nginx: {
    description: 'High-performance web server and reverse proxy. Learn configuration and load balancing.',
    resources: [
      { title: 'Nginx Beginner\'s Guide', url: 'https://nginx.org/en/docs/beginners_guide.html', type: 'docs' },
    ],
  },
  TensorFlow: {
    description: 'End-to-end ML platform. Strong production deployment story.',
    resources: [
      { title: 'TensorFlow Tutorials', url: 'https://www.tensorflow.org/tutorials', type: 'tutorial' },
    ],
  },
  PyTorch: {
    description: 'Research-friendly ML framework. Dominant in academic papers and modern LLMs.',
    resources: [
      { title: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/', type: 'tutorial' },
    ],
  },
  Pandas: {
    description: 'Python library for tabular data analysis. Essential for data science.',
    resources: [
      { title: 'Pandas User Guide', url: 'https://pandas.pydata.org/docs/user_guide/index.html', type: 'docs' },
    ],
  },
  NumPy: {
    description: 'Foundational Python library for numerical computing and N-dimensional arrays.',
    resources: [
      { title: 'NumPy Quickstart', url: 'https://numpy.org/doc/stable/user/quickstart.html', type: 'docs' },
    ],
  },
  'Machine Learning': {
    description: 'Algorithms that learn patterns from data. Start with classical ML before deep learning.',
    resources: [
      { title: 'Andrew Ng — ML Specialization', url: 'https://www.coursera.org/specializations/machine-learning-introduction', type: 'course' },
      { title: 'scikit-learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html', type: 'docs' },
    ],
  },
  'Deep Learning': {
    description: 'Neural networks at scale. Foundation for modern computer vision and NLP.',
    resources: [
      { title: 'Deep Learning Specialization', url: 'https://www.coursera.org/specializations/deep-learning', type: 'course' },
      { title: 'fast.ai Practical Deep Learning', url: 'https://course.fast.ai/', type: 'course' },
    ],
  },
  NLP: {
    description: 'Natural Language Processing. Modern NLP is dominated by transformer models.',
    resources: [
      { title: 'Hugging Face NLP Course', url: 'https://huggingface.co/learn/nlp-course', type: 'course' },
    ],
  },
  LLM: {
    description: 'Large Language Models. Learn prompting, fine-tuning, RAG, and deployment.',
    resources: [
      { title: 'Hugging Face LLM Course', url: 'https://huggingface.co/learn/nlp-course', type: 'course' },
      { title: 'Anthropic Prompt Engineering Guide', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', type: 'docs' },
    ],
  },
  Git: {
    description: 'Distributed version control. Master branching, rebasing, and resolving conflicts.',
    resources: [
      { title: 'Pro Git (free book)', url: 'https://git-scm.com/book/en/v2', type: 'book' },
      { title: 'Learn Git Branching (interactive)', url: 'https://learngitbranching.js.org/', type: 'practice' },
    ],
  },
  Agile: {
    description: 'Iterative development methodology. Understand sprints, retros, and the Agile manifesto.',
    resources: [
      { title: 'Atlassian Agile Coach', url: 'https://www.atlassian.com/agile', type: 'tutorial' },
    ],
  },
  Scrum: {
    description: 'Most popular Agile framework. Learn roles, ceremonies, and the Scrum Guide.',
    resources: [
      { title: 'The Scrum Guide', url: 'https://scrumguides.org/scrum-guide.html', type: 'docs' },
    ],
  },
  Figma: {
    description: 'Collaborative design tool. Standard for modern UI/UX work.',
    resources: [
      { title: 'Figma Learn', url: 'https://help.figma.com/hc/en-us/categories/360002051613-Get-started', type: 'tutorial' },
    ],
  },
  Jest: {
    description: 'JavaScript testing framework. Built-in mocking, snapshots, and coverage.',
    resources: [
      { title: 'Jest Docs', url: 'https://jestjs.io/docs/getting-started', type: 'docs' },
    ],
  },
  Cypress: {
    description: 'End-to-end testing for web apps. Runs in a real browser with great DX.',
    resources: [
      { title: 'Cypress Docs', url: 'https://docs.cypress.io/', type: 'docs' },
    ],
  },
  Playwright: {
    description: 'Modern cross-browser E2E testing. Microsoft\'s answer to Cypress with multi-browser support.',
    resources: [
      { title: 'Playwright Docs', url: 'https://playwright.dev/docs/intro', type: 'docs' },
    ],
  },
  'React Native': {
    description: 'Build native mobile apps with React. Single codebase for iOS and Android.',
    resources: [
      { title: 'React Native Docs', url: 'https://reactnative.dev/docs/getting-started', type: 'docs' },
    ],
  },
  Flutter: {
    description: 'Cross-platform mobile framework using Dart. Strong UI capabilities.',
    resources: [
      { title: 'Flutter Codelabs', url: 'https://docs.flutter.dev/codelabs', type: 'tutorial' },
    ],
  },
  Kotlin: {
    description: 'Modern JVM language. Official choice for Android development.',
    resources: [
      { title: 'Kotlin Docs', url: 'https://kotlinlang.org/docs/getting-started.html', type: 'docs' },
    ],
  },
  Swift: {
    description: 'Apple\'s language for iOS, macOS, watchOS, and tvOS apps.',
    resources: [
      { title: 'Swift.org Documentation', url: 'https://www.swift.org/documentation/', type: 'docs' },
    ],
  },
  Qase: {
    description: 'Test management platform for organizing test cases, runs, and reporting QA results.',
    resources: [
      { title: 'Qase Docs', url: 'https://help.qase.io/en/', type: 'docs' },
    ],
  },
  English: {
    description: 'Working English is essential for QA: reading specs, writing bug reports, and team communication.',
    resources: [
      { title: 'BBC Learning English', url: 'https://www.bbc.co.uk/learningenglish', type: 'course' },
    ],
  },
};

function fallbackResource(skill) {
  return {
    description: `Skill mentioned in the vacancy you matched against. Explore official docs and beginner tutorials.`,
    resources: [
      {
        title: `Search "${skill} tutorial"`,
        url: `https://www.google.com/search?q=${encodeURIComponent(skill + ' tutorial')}`,
        type: 'search',
      },
      {
        title: `${skill} on YouTube`,
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(skill + ' tutorial')}`,
        type: 'video',
      },
    ],
  };
}

function getSkillResource(skill) {
  if (SKILL_RESOURCES[skill]) return SKILL_RESOURCES[skill];
  const lower = skill.toLowerCase();
  for (const key of Object.keys(SKILL_RESOURCES)) {
    if (key.toLowerCase() === lower) return SKILL_RESOURCES[key];
  }
  return fallbackResource(skill);
}

module.exports = { getSkillResource, SKILL_RESOURCES };
