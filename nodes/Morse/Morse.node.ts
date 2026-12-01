import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class Morse implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Morse',
		name: 'morse',
		icon: { light: 'file:../../icons/morse.svg', dark: 'file:../../icons/morse.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Send messages to Morse: private, unrestricted, and open-source inference, uncensored builds included',
		defaults: {
			name: 'Morse',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'morseApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://inference.trymorse.ai/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Chat',
						value: 'chat',
					},
					{
						name: 'Model',
						value: 'model',
					},
				],
				default: 'chat',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['chat'],
					},
				},
				options: [
					{
						name: 'Message a Model',
						value: 'complete',
						action: 'Message a model',
						description: 'Send a message and get the model reply',
						routing: {
							request: {
								method: 'POST',
								url: '/chat/completions',
								body: {
									model: '={{$parameter.model}}',
									messages:
										'={{ ($parameter.systemMessage ? [{ role: "system", content: $parameter.systemMessage }] : []).concat([{ role: "user", content: $parameter.prompt }]) }}',
								},
							},
						},
					},
				],
				default: 'complete',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['model'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						action: 'Get many models',
						description: 'List the models Morse serves',
						routing: {
							request: {
								method: 'GET',
								url: '/models',
							},
							output: {
								postReceive: [{ type: 'rootProperty', properties: { property: 'data' } }],
							},
						},
					},
				],
				default: 'getAll',
			},
			{
				displayName: 'Model Name or ID',
				name: 'model',
				type: 'options',
				required: true,
				displayOptions: {
					show: {
						resource: ['chat'],
					},
				},
				description:
					'The model which will generate the reply. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
				typeOptions: {
					loadOptions: {
						routing: {
							request: {
								method: 'GET',
								url: '/models',
							},
							output: {
								postReceive: [
									{ type: 'rootProperty', properties: { property: 'data' } },
									{
										type: 'setKeyValue',
										properties: {
											name: '={{$responseItem.label || $responseItem.id}}',
											value: '={{$responseItem.id}}',
										},
									},
									{ type: 'sort', properties: { key: 'name' } },
								],
							},
						},
					},
				},
				default: 'deepseek/deepseek-v4.1-flash',
			},
			{
				displayName: 'Prompt',
				name: 'prompt',
				type: 'string',
				required: true,
				typeOptions: { rows: 4 },
				displayOptions: {
					show: {
						resource: ['chat'],
					},
				},
				default: '',
				description: 'The user message to send to the model',
			},
			{
				displayName: 'System Message',
				name: 'systemMessage',
				type: 'string',
				typeOptions: { rows: 2 },
				displayOptions: {
					show: {
						resource: ['chat'],
					},
				},
				default: '',
				description: 'Optional instructions that set how the model answers',
			},
			{
				displayName: 'Options',
				name: 'options',
				placeholder: 'Add Option',
				type: 'collection',
				displayOptions: {
					show: {
						resource: ['chat'],
					},
				},
				default: {},
				options: [
					{
						displayName: 'Maximum Number of Tokens',
						name: 'maxTokens',
						default: 1024,
						typeOptions: { minValue: 1 },
						description: 'The maximum number of tokens to generate in the reply',
						type: 'number',
						routing: {
							send: {
								type: 'body',
								property: 'max_tokens',
							},
						},
					},
					{
						displayName: 'Sampling Temperature',
						name: 'temperature',
						default: 0.7,
						typeOptions: { maxValue: 2, minValue: 0, numberPrecision: 1 },
						description:
							'Controls randomness: Lowering results in less random completions. As the temperature approaches zero, the model will become deterministic and repetitive.',
						type: 'number',
						routing: {
							send: {
								type: 'body',
								property: 'temperature',
							},
						},
					},
					{
						displayName: 'Top P',
						name: 'topP',
						default: 1,
						typeOptions: { maxValue: 1, minValue: 0, numberPrecision: 1 },
						description:
							'Controls diversity via nucleus sampling: 0.5 means half of all likelihood-weighted options are considered',
						type: 'number',
						routing: {
							send: {
								type: 'body',
								property: 'top_p',
							},
						},
					},
				],
			},
		],
	};
}
