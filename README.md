# n8n-nodes-morse

This is an n8n community node. It lets you use [Morse](https://trymorse.ai/inference) chat models in your n8n workflows.

Morse is a private, OpenAI-compatible inference API. Morse keeps no prompt and no response, providers see Morse as the customer, not you, and the catalog covers open-weight models such as DeepSeek, GLM, Qwen, Kimi, Gemma, Llama, MiniMax and Mistral.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation)
[Nodes](#nodes)
[Credentials](#credentials)
[Compatibility](#compatibility)
[Usage](#usage)
[Resources](#resources)
[Version history](#version-history)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation. The package name is `n8n-nodes-morse`.

## Nodes

### Morse Chat Model

A chat model sub-node. Connect it to the **AI Agent**, **Basic LLM Chain**, **Question and Answer Chain** or any other node that takes a chat model.

- **Model**: pick from the live Morse model list, or set a model ID with an expression. The default is `deepseek/deepseek-v4.1-flash`.
- **Options**: maximum number of tokens, sampling temperature, top P.

Tool calling works with models that support tools, so the AI Agent node can use its tools with them.

### Morse

A regular node for workflows without an agent.

- **Chat > Message a Model**: send a prompt (and an optional system message) and get the model's reply.
- **Model > Get Many**: list the models Morse serves, with their context length, prices and supported parameters.

## Credentials

1. Create an account and an API key in the [Morse console](https://console.trymorse.ai).
2. In n8n, create a **Morse API** credential and paste the key.

n8n checks the key against `https://inference.trymorse.ai/v1/models` when you save the credential.

## Compatibility

Requires an n8n version that supports AI community nodes (`@n8n/ai-node-sdk`). Built with `@n8n/node-cli` 0.58.

## Usage

A minimal agent:

1. Add a **Chat Trigger** and an **AI Agent** node.
2. Connect **Morse Chat Model** to the agent's **Chat Model** input and pick a model, for example `deepseek/deepseek-v4.1-flash`, `z-ai/glm-5.3` or `qwen/qwen3-coder`.
3. Add tools to the agent as usual.

Model IDs are listed at [trymorse.ai/inference/models](https://trymorse.ai/inference/models).

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [Morse inference docs](https://trymorse.ai/inference/docs)
- [Morse with n8n](https://trymorse.ai/inference/docs/tools/n8n)
- [Morse model list](https://trymorse.ai/inference/models)

## Version history

### 0.1.0

First release: Morse Chat Model sub-node, Morse node (chat and model list) and the Morse API credential.
