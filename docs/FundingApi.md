# .FundingApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**attachFundingApplicationFile**](FundingApi.md#attachFundingApplicationFile) | **POST** /org/{orgId}/fundingApplication/{fundingApplicationId}/file | attach a file to a funding application draft
[**createFundingApplication**](FundingApi.md#createFundingApplication) | **POST** /org/{orgId}/fundingApplication | create funding application
[**createFundingApplicationDraft**](FundingApi.md#createFundingApplicationDraft) | **POST** /org/{orgId}/fundingApplication/draft | save a funding application draft
[**getFundingApplication**](FundingApi.md#getFundingApplication) | **GET** /org/{orgId}/fundingApplication/{fundingApplicationId} | get funding application
[**listFundingApplications**](FundingApi.md#listFundingApplications) | **GET** /org/{orgId}/fundingApplication | list funding applications
[**listFundingBenefits**](FundingApi.md#listFundingBenefits) | **GET** /org/{orgId}/funding/benefit | list the organization\&#39;s funding benefits
[**previewFundingApplicationFieldMapping**](FundingApi.md#previewFundingApplicationFieldMapping) | **POST** /org/{orgId}/fundingApplication/fieldMapping/preview | preview funding application field mapping
[**submitFundingApplication**](FundingApi.md#submitFundingApplication) | **POST** /org/{orgId}/fundingApplication/{fundingApplicationId}/submit | submit a funding application draft to AWS
[**validateFundingApplicationPayload**](FundingApi.md#validateFundingApplicationPayload) | **POST** /org/{orgId}/fundingApplication/validate | validate funding application payload


# **attachFundingApplicationFile**
> FundingApplicationDraftResponse attachFundingApplicationFile(data)

Attach a supporting file to an unsent draft saved by CreateFundingApplicationDraft, sending the file inline: its text in contentText (a CSV) or its bytes base64-encoded in contentBase64 (any other file), never both. Suger stores it as the console\'s upload does and adds it to the draft\'s FileDetails; SubmitFundingApplication then sends it to AWS with the request. A POC request needs its AWS pricing calculator: attach the calculator\'s CSV or PDF export as documentType \"Proof of Cost\", or instead put the calculator.aws share link in BenefitApplicationDetails.AwsCalculatorUrls through CreateFundingApplicationDraft. An MDF request needs its supporting documents, e.g. documentType \"Marketing Plan\". fileName takes letters, digits, \'.\', \'_\' and \'-\' and an extension AWS accepts (csv, pdf, doc, docx, xlsx, pptx, png, jpg, jpeg, svg); a file of the same name replaces the earlier one; at most 10 MB. The answer is the draft, with each file named but never its URL, and `errors` listing what is still missing (empty when it is ready to submit). An application that is not an unsent draft answers 409, an unknown id 404, and a bad file 400 with the field `errors`.

### Example


```typescript
import { createConfiguration, FundingApi } from '';
import type { FundingApiAttachFundingApplicationFileRequest } from '';

const configuration = createConfiguration();
const apiInstance = new FundingApi(configuration);

const request: FundingApiAttachFundingApplicationFileRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Funding Application ID
  fundingApplicationId: "fundingApplicationId_example",
    // The file, inline
  data: {
    contentBase64: "contentBase64_example",
    contentText: "contentText_example",
    documentType: "documentType_example",
    fileName: "fileName_example",
  },
};

const data = await apiInstance.attachFundingApplicationFile(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **AttachFundingApplicationFileRequest**| The file, inline |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **fundingApplicationId** | [**string**] | Funding Application ID | defaults to undefined


### Return type

**FundingApplicationDraftResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | The file is invalid |  -  |
**404** | Not found |  -  |
**409** | Not an unsent draft |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createFundingApplication**
> OperationExecutionDetails createFundingApplication(data)

Create an AWS funding application and send it to AWS Partner Central in the same call, or resubmit an existing one. This is the one-step path, for callers whose approval happens before the call; to stage a request for a person to review first, use CreateFundingApplicationDraft and then SubmitFundingApplication. The body is a funding application with `partner` AWS, the AWS benefit application in `info.awsBenefitApplication` (check it with ValidateFundingApplicationPayload first) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. Without an `id` it creates a new application. With the `id` of an existing one it resubmits it: use this when AWS asked for changes (status ACTION_REQUIRED) or the submission did not complete (status CREATE_FAILED with AWS status PENDING_SUBMISSION), sending the whole application back with the fields corrected. The response is the started submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). When the organization has the Salesforce funding approval process on, a new application whose `approvalInfo.approvalStatus` is not Approved is held as DRAFT for an approver, and Declined always holds it as DRAFT; the response is then null. Content that fails validation answers 400 with the reasons in `message`, and each field to fix, with its reason, in `info` (a list of `{field, message}`).

### Example


```typescript
import { createConfiguration, FundingApi } from '';
import type { FundingApiCreateFundingApplicationRequest } from '';

const configuration = createConfiguration();
const apiInstance = new FundingApi(configuration);

const request: FundingApiCreateFundingApplicationRequest = {
    // Organization ID
  orgId: "orgId_example",
    // The funding application to create or resubmit
  data: {
    approvalInfo: ,
    creationTime: "creationTime_example",
    errorMessages: [
      "errorMessages_example",
    ],
    externalId: "externalId_example",
    hubspotDealId: "hubspotDealId_example",
    id: "id_example",
    info: ,
    lastUpdateTime: "lastUpdateTime_example",
    organizationId: "organizationId_example",
    partner: ,
    salesforceFundingId: "salesforceFundingId_example",
    salesforceOpportunityId: "salesforceOpportunityId_example",
    status: "status_example",
  },
};

const data = await apiInstance.createFundingApplication(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **OrmFundingApplication**| The funding application to create or resubmit |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**OperationExecutionDetails**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createFundingApplicationDraft**
> FundingApplicationDraftResponse createFundingApplicationDraft(data)

Save an AWS funding application as a draft for a person to review. The draft is not sent to AWS Partner Central: it is stored with status DRAFT and approval status Submitted, whatever approvalInfo the body carries, and SubmitFundingApplication is the call that sends it. Fields still missing or invalid do not block the save; the response lists them in `errors` (empty when the draft is ready to submit), so fill them and call this again with the draft\'s `id` to update the same draft. The body is a funding application: put the AWS benefit application in `info.awsBenefitApplication` (the `fundingApplication` object that PreviewFundingApplicationFieldMapping returns has that shape) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. `info.awsBenefitApplication.BenefitId` names the program and is required; an unknown program is rejected with 400 and nothing is saved. Updating an application that is not an unsent draft returns 409; an `id` that names no application returns 404.

### Example


```typescript
import { createConfiguration, FundingApi } from '';
import type { FundingApiCreateFundingApplicationDraftRequest } from '';

const configuration = createConfiguration();
const apiInstance = new FundingApi(configuration);

const request: FundingApiCreateFundingApplicationDraftRequest = {
    // Organization ID
  orgId: "orgId_example",
    // The funding application to save as a draft
  data: {
    approvalInfo: ,
    creationTime: "creationTime_example",
    errorMessages: [
      "errorMessages_example",
    ],
    externalId: "externalId_example",
    hubspotDealId: "hubspotDealId_example",
    id: "id_example",
    info: ,
    lastUpdateTime: "lastUpdateTime_example",
    organizationId: "organizationId_example",
    partner: ,
    salesforceFundingId: "salesforceFundingId_example",
    salesforceOpportunityId: "salesforceOpportunityId_example",
    status: "status_example",
  },
};

const data = await apiInstance.createFundingApplicationDraft(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **OrmFundingApplication**| The funding application to save as a draft |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**FundingApplicationDraftResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | The program is missing or unknown |  -  |
**404** | Not found |  -  |
**409** | Not an unsent draft |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getFundingApplication**
> OrmFundingApplication getFundingApplication()

Get one AWS funding application by its Suger id, with the fields ListFundingApplications describes: `status`, `approvalInfo`, `externalId`, the CRM links, `errorMessages` from failed submissions, and `info.awsBenefitApplication` with the program, AWS\'s status and stage, and the program details.

### Example


```typescript
import { createConfiguration, FundingApi } from '';
import type { FundingApiGetFundingApplicationRequest } from '';

const configuration = createConfiguration();
const apiInstance = new FundingApi(configuration);

const request: FundingApiGetFundingApplicationRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Funding Application ID
  fundingApplicationId: "fundingApplicationId_example",
};

const data = await apiInstance.getFundingApplication(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **fundingApplicationId** | [**string**] | Funding Application ID | defaults to undefined


### Return type

**OrmFundingApplication**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**404** | Not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listFundingApplications**
> CrudListBaseResponseOrmFundingApplication listFundingApplications()

List the organization\'s AWS funding applications: requests for funding programs such as MDF, POC, MAP, MPOPP:Grow and MPOPP:Activate, whether filed from the Suger console, Salesforce or HubSpot, or saved as drafts with CreateFundingApplicationDraft. Deleted applications are excluded; results are paginated. Each application carries `status` (DRAFT, PENDING_CREATE, CREATE_FAILED, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, REJECTED or CANCELLED), `approvalInfo`, `externalId` (the AWS benefit application id, empty until it reaches AWS Partner Central), `salesforceOpportunityId`, `hubspotDealId`, and `info.awsBenefitApplication` with the program\'s `BenefitId`, AWS\'s own `Status` and `Stage`, the program details and `AssociatedResources` (the ACE opportunity it is filed for). To check whether a request already exists for an opportunity before drafting one, filter on that opportunity, e.g. `q=(ilike info.awsBenefitApplication.AssociatedResources \"O1234567\")`; `q=(= status \"DRAFT\")` lists the drafts.

### Example


```typescript
import { createConfiguration, FundingApi } from '';
import type { FundingApiListFundingApplicationsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new FundingApi(configuration);

const request: FundingApiListFundingApplicationsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Page size (default 20, max 100) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // Query style: \'json\' or \'lisp\' (default \'lisp\') (optional)
  qs: "qs_example",
    // Filter expression in the format specified by qs param (optional)
  q: "q_example",
    // Sort style: \'json\' or \'simple\' (default \'simple\') (optional)
  ss: "ss_example",
    // Sort expression in the format specified by ss param (optional)
  s: "s_example",
};

const data = await apiInstance.listFundingApplications(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **pageSize** | [**number**] | Page size (default 20, max 100) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **qs** | [**string**] | Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;) | (optional) defaults to undefined
 **q** | [**string**] | Filter expression in the format specified by qs param | (optional) defaults to undefined
 **ss** | [**string**] | Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;) | (optional) defaults to undefined
 **s** | [**string**] | Sort expression in the format specified by ss param | (optional) defaults to undefined


### Return type

**CrudListBaseResponseOrmFundingApplication**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listFundingBenefits**
> Array<FundingBenefit> listFundingBenefits()

List the AWS benefit wallets this organization holds — the funding AWS has set aside for it, and how much of each is left. One entry per wallet, with its program (MDF, POC, MAP, ISVWMP, MPOPP:Grow, MPOPP:Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF), status, currency, start and expiry, and the amounts its fulfillment type carries: a consumable allocation reports allocated, utilized and remaining, a credit allocation reports allocated and issued, and a disbursement reports what was paid out. Per-application drawdowns — cash claims and credit issued against a funding application — draw on a wallet already listed and are not returned; access-type (non-monetary) allocations are not listed either. Read the fulfillmentType field to know which amounts apply. Narrow with the program parameter, to one program or to a family: MPOPP covers both MPOPP programs and PIF both PIF programs. These are balances, not approvals: spending a benefit against a deal is a separate funding application.

### Example


```typescript
import { createConfiguration, FundingApi } from '';
import type { FundingApiListFundingBenefitsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new FundingApi(configuration);

const request: FundingApiListFundingBenefitsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Filter by funding program (e.g. MAP, POC, MPOPP:Grow) or by family (MPOPP, PIF), case-insensitive (optional)
  program: "program_example",
};

const data = await apiInstance.listFundingBenefits(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **program** | [**string**] | Filter by funding program (e.g. MAP, POC, MPOPP:Grow) or by family (MPOPP, PIF), case-insensitive | (optional) defaults to undefined


### Return type

**Array<FundingBenefit>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **previewFundingApplicationFieldMapping**
> StructsFundingApplicationFieldMappingPreviewResponse previewFundingApplicationFieldMapping(data)

Prefill an AWS benefit application from one CRM opportunity, using the field mapping the organization configured in the Suger console for that program. Pass the Salesforce opportunity id or HubSpot deal id in `crmOpportunityID`, and in `contextKey` the CRM (`crmPartner`: SALESFORCE or HUBSPOT), `cloudPartner` AWS, and the `programType` (MDF, POC, MAP, Misc for ISV Workload Migration, MPOPP Grow, MPOPP Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF) and `fundingType` (CASH or CREDITS) of a configured mapping; with no mapping configured for that combination it answers 404. When the opportunity is linked to an approved AWS co-sell referral, the referral\'s ACE opportunity id is filled in too. Nothing is saved: pass `result.fundingApplication` as `info.awsBenefitApplication` to CreateFundingApplicationDraft. `result.mappingErrors` lists fields the mapping could not fill, and `result.warnings` notes such as a missing linked referral.

### Example


```typescript
import { createConfiguration, FundingApi } from '';
import type { FundingApiPreviewFundingApplicationFieldMappingRequest } from '';

const configuration = createConfiguration();
const apiInstance = new FundingApi(configuration);

const request: FundingApiPreviewFundingApplicationFieldMappingRequest = {
    // Organization ID
  orgId: "orgId_example",
    // RequestBody
  data: {
    contextKey: {
      cloudPartner: "",
      crmPartner: "",
      fundingType: "fundingType_example",
      programType: "programType_example",
    },
    crmOpportunityID: "crmOpportunityID_example",
  },
};

const data = await apiInstance.previewFundingApplicationFieldMapping(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **StructsFundingApplicationFieldMappingPreviewRequest**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**StructsFundingApplicationFieldMappingPreviewResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | Bad request error |  -  |
**404** | Not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **submitFundingApplication**
> OperationExecutionDetails submitFundingApplication()

Send a draft saved by CreateFundingApplicationDraft to AWS Partner Central. Call it only after a person has approved the draft: it records the approval (approval status Approved), moves the application to PENDING_CREATE and starts the submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). The draft is validated again first; while fields are missing it answers 400 with the field `errors` and the draft stays as it was. An application that is not an unsent draft, is already on AWS Partner Central, or was declined by an approver answers 409, as does a second submit of the same draft.

### Example


```typescript
import { createConfiguration, FundingApi } from '';
import type { FundingApiSubmitFundingApplicationRequest } from '';

const configuration = createConfiguration();
const apiInstance = new FundingApi(configuration);

const request: FundingApiSubmitFundingApplicationRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Funding Application ID
  fundingApplicationId: "fundingApplicationId_example",
};

const data = await apiInstance.submitFundingApplication(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **fundingApplicationId** | [**string**] | Funding Application ID | defaults to undefined


### Return type

**OperationExecutionDetails**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | The draft still has field errors |  -  |
**404** | Not found |  -  |
**409** | Not an unsent draft |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **validateFundingApplicationPayload**
> StructsValidateFundingApplicationResponse validateFundingApplicationPayload(data)

Check an AWS benefit application against the rules AWS Partner Central applies on submission, without saving or sending anything. Put the benefit application (the shape of a funding application\'s `info.awsBenefitApplication`, or the `fundingApplication` object PreviewFundingApplicationFieldMapping returns) in the body\'s `fundingApplication`. The response lists each field AWS would reject, with the reason, in `errors`; an empty list means it is ready to submit.

### Example


```typescript
import { createConfiguration, FundingApi } from '';
import type { FundingApiValidateFundingApplicationPayloadRequest } from '';

const configuration = createConfiguration();
const apiInstance = new FundingApi(configuration);

const request: FundingApiValidateFundingApplicationPayloadRequest = {
    // Organization ID
  orgId: "orgId_example",
    // RequestBody
  data: {
    contextKey: {
      cloudPartner: "",
      crmPartner: "",
      fundingType: "fundingType_example",
      programType: "programType_example",
    },
    fundingApplication: {
      "key": {},
    },
  },
};

const data = await apiInstance.validateFundingApplicationPayload(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **StructsValidateFundingApplicationRequest**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**StructsValidateFundingApplicationResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success |  -  |
**400** | Bad request error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


