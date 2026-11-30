import type {
	ICredentialDataDecryptedObject,
	ICredentialTestRequest,
	ICredentialType,
	IHttpRequestOptions,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

export class MorseApi implements ICredentialType {
	name = 'morseApi';

	displayName = 'Morse API';

	icon: Icon = { light: 'file:../icons/morse.svg', dark: 'file:../icons/morse.dark.svg' };

	documentationUrl = 'https://trymorse.ai/inference/docs/tools/n8n';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'Create a key in the <a href="https://console.trymorse.ai" target="_blank">Morse console</a>',
		},
	];

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://inference.trymorse.ai/v1',
			url: '/models',
		},
	};

	async authenticate(
		credentials: ICredentialDataDecryptedObject,
		requestOptions: IHttpRequestOptions,
	): Promise<IHttpRequestOptions> {
		requestOptions.headers ??= {};
		requestOptions.headers['Authorization'] = `Bearer ${credentials.apiKey}`;
		return requestOptions;
	}
}
