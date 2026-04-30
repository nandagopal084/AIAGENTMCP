---
name: BrowserAgent
description: "Browser Agent"
argument-hint: The inputs this agent expects, e.g., "a task to implement" or "a question to answer".
tools: ['playwright/*'] # specify the tools this agent can use. If not set, all enabled tools are allowed.
---

<!-- Tip: Use /create-agent in chat to generate content with agent assistance -->

First do manual flow then automate it using playwright. The flow is to open the website, click on login, enter credentials, click on login button, wait for products page to load, add iPhone X to cart, and proceed to checkout.