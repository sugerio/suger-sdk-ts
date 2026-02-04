# .CRMEnrichmentApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**orgOrgIdCrmEnrichmentOnDemandPost**](CRMEnrichmentApi.md#orgOrgIdCrmEnrichmentOnDemandPost) | **POST** /org/{orgId}/crm/enrichment/on-demand | Trigger on-demand CRM record enrichment
[**orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet**](CRMEnrichmentApi.md#orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet) | **GET** /org/{orgId}/integration/{partner}/{service}/enrichment/progress | Get CRM enrichment progress
[**orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost**](CRMEnrichmentApi.md#orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost) | **POST** /org/{orgId}/integration/{partner}/{service}/enrichment/validate-query | Validate CRM query


# **orgOrgIdCrmEnrichmentOnDemandPost**
> TriggerOnDemandEnrichmentResponse orgOrgIdCrmEnrichmentOnDemandPost()

Enriches a single CRM record with intelligence data when viewing the record in browser extension

### Example


```typescript
import { createConfiguration, CRMEnrichmentApi } from '';
import type { CRMEnrichmentApiOrgOrgIdCrmEnrichmentOnDemandPostRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CRMEnrichmentApi(configuration);

const request: CRMEnrichmentApiOrgOrgIdCrmEnrichmentOnDemandPostRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Company domain (e.g., acme.com)
  companyDomain: "companyDomain_example",
    // CRM record ID
  crmRecordId: "crmRecordId_example",
    // CRM record type (e.g., Opportunity, deals)
  crmRecordType: "crmRecordType_example",
    // Company name (fallback if domain lookup fails) (optional)
  companyName: "companyName_example",
};

const data = await apiInstance.orgOrgIdCrmEnrichmentOnDemandPost(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **companyDomain** | [**string**] | Company domain (e.g., acme.com) | defaults to undefined
 **crmRecordId** | [**string**] | CRM record ID | defaults to undefined
 **crmRecordType** | [**string**] | CRM record type (e.g., Opportunity, deals) | defaults to undefined
 **companyName** | [**string**] | Company name (fallback if domain lookup fails) | (optional) defaults to undefined


### Return type

**TriggerOnDemandEnrichmentResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet**
> PkgHandlerGetEnrichmentProgressResponse orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet()

Returns the progress of enrichment for a specific CRM record type, including cycle status and record counts

### Example


```typescript
import { createConfiguration, CRMEnrichmentApi } from '';
import type { CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentProgressGetRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CRMEnrichmentApi(configuration);

const request: CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentProgressGetRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Partner (SALESFORCE or HUBSPOT)
  partner: "partner_example",
    // Service (CRM)
  service: "service_example",
    // Record type (e.g., Opportunity, Account, deals, companies)
  recordType: "recordType_example",
};

const data = await apiInstance.orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **partner** | [**string**] | Partner (SALESFORCE or HUBSPOT) | defaults to undefined
 **service** | [**string**] | Service (CRM) | defaults to undefined
 **recordType** | [**string**] | Record type (e.g., Opportunity, Account, deals, companies) | defaults to undefined


### Return type

**PkgHandlerGetEnrichmentProgressResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost**
> PkgHandlerValidateQueryResponse orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost(request)

Validates a SOQL query (Salesforce) or Search API query (HubSpot) by executing it and returning record count

### Example


```typescript
import { createConfiguration, CRMEnrichmentApi } from '';
import type { CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPostRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CRMEnrichmentApi(configuration);

const request: CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPostRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Partner (SALESFORCE or HUBSPOT)
  partner: "partner_example",
    // Service (CRM)
  service: "service_example",
    // Query validation request
  request: {
    recordQuery: "recordQuery_example",
    recordType: "recordType_example",
  },
};

const data = await apiInstance.orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **request** | **PkgHandlerValidateQueryRequest**| Query validation request |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **partner** | [**string**] | Partner (SALESFORCE or HUBSPOT) | defaults to undefined
 **service** | [**string**] | Service (CRM) | defaults to undefined


### Return type

**PkgHandlerValidateQueryResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**404** | Not Found |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


