import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovPramericalifeApi implements ICredentialType {
        name = 'N8nDevApisetuGovPramericalifeApi';

        displayName = 'Apisetu Gov Pramericalife API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovPramericalife/apisetu-gov-pramericalife.svg', dark: 'file:../nodes/ApisetuGovPramericalife/apisetu-gov-pramericalife.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/pramericalife/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/pramericalife/v3',
                        description: 'The base URL of your Apisetu Gov Pramericalife API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
