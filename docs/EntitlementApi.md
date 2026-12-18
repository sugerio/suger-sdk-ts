# .EntitlementApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**addEntitlementCredit**](EntitlementApi.md#addEntitlementCredit) | **POST** /org/{orgId}/entitlement/{entitlementId}/addCredit | add entitlement credit
[**adjustEntitlementRenewalUplift**](EntitlementApi.md#adjustEntitlementRenewalUplift) | **POST** /org/{orgId}/entitlement/{entitlementId}/renewal/adjustUplift | Adjust the renewal uplift for an entitlement
[**applyAddonToEntitlement**](EntitlementApi.md#applyAddonToEntitlement) | **POST** /org/{orgId}/entitlement/{entitlementId}/addon | apply addon to entitlement
[**approveEntitlement**](EntitlementApi.md#approveEntitlement) | **POST** /org/{orgId}/entitlement/{entitlementId}/approve | approve entitlement
[**cancelEntitlement**](EntitlementApi.md#cancelEntitlement) | **POST** /org/{orgId}/entitlement/{entitlementId}/cancel | cancel entitlement
[**createBillingRefundRequests**](EntitlementApi.md#createBillingRefundRequests) | **POST** /org/{orgId}/entitlement/{entitlementId}/refund | create billing refund requests
[**createEntitlement**](EntitlementApi.md#createEntitlement) | **POST** /org/{orgId}/entitlement | create entitlement
[**deleteEntitlementTerm**](EntitlementApi.md#deleteEntitlementTerm) | **DELETE** /org/{orgId}/entitlement/{entitlementId}/entitlementTerm/{entitlementTermId} | delete entitlement term
[**divideEntitlementCommit**](EntitlementApi.md#divideEntitlementCommit) | **POST** /org/{orgId}/entitlement/{entitlementId}/divideCommit | divide entitlement commit
[**getEntitlement**](EntitlementApi.md#getEntitlement) | **GET** /org/{orgId}/entitlement/{entitlementId} | get entitlement
[**getEntitlementPdf**](EntitlementApi.md#getEntitlementPdf) | **GET** /org/{orgId}/entitlement/{entitlementId}/pdf | get entitlement agreement PDF
[**getEntitlementRenewalDraftOffer**](EntitlementApi.md#getEntitlementRenewalDraftOffer) | **GET** /org/{orgId}/entitlement/{entitlementId}/renewal/draftOffer | Get the draft renewal offer for an entitlement
[**getEntitlementTerm**](EntitlementApi.md#getEntitlementTerm) | **GET** /org/{orgId}/entitlement/{entitlementId}/entitlementTerm/{entitlementTermId} | get entitlement term
[**listBillingRefundInvoices**](EntitlementApi.md#listBillingRefundInvoices) | **GET** /org/{orgId}/entitlement/{entitlementId}/refund/invoice | list refundable invoices
[**listBillingRefundRequests**](EntitlementApi.md#listBillingRefundRequests) | **GET** /org/{orgId}/entitlement/{entitlementId}/refund | list billing refund requests
[**listEntitlementCancellationRequests**](EntitlementApi.md#listEntitlementCancellationRequests) | **GET** /org/{orgId}/entitlement/{entitlementId}/cancel | list entitlement cancellation requests
[**listEntitlementTerms**](EntitlementApi.md#listEntitlementTerms) | **GET** /org/{orgId}/entitlement/{entitlementId}/entitlementTerm | list entitlement terms
[**listEntitlements**](EntitlementApi.md#listEntitlements) | **GET** /org/{orgId}/entitlement | list entitlements
[**optOutEntitlementRenewal**](EntitlementApi.md#optOutEntitlementRenewal) | **POST** /org/{orgId}/entitlement/{entitlementId}/renewal/optOut | Opt out of auto-renewal for an entitlement
[**queryEntitlements**](EntitlementApi.md#queryEntitlements) | **GET** /org/{orgId}/entitlement/query | query entitlements
[**scheduleEntitlementCancellation**](EntitlementApi.md#scheduleEntitlementCancellation) | **POST** /org/{orgId}/entitlement/{entitlementId}/scheduleCancellation | schedule entitlement cancellation
[**unscheduleEntitlementCancellation**](EntitlementApi.md#unscheduleEntitlementCancellation) | **POST** /org/{orgId}/entitlement/{entitlementId}/unscheduleCancellation | unschedule entitlement cancellation
[**updateEntitlementMetaInfo**](EntitlementApi.md#updateEntitlementMetaInfo) | **PATCH** /org/{orgId}/entitlement/{entitlementId}/metaInfo | update entitlement meta info
[**updateEntitlementName**](EntitlementApi.md#updateEntitlementName) | **PATCH** /org/{orgId}/entitlement/{entitlementId}/entitlementName | update entitlement name
[**updateEntitlementPriceModel**](EntitlementApi.md#updateEntitlementPriceModel) | **PATCH** /org/{orgId}/entitlement/{entitlementId}/priceModel | update entitlement price model
[**updateEntitlementSeat**](EntitlementApi.md#updateEntitlementSeat) | **PATCH** /org/{orgId}/entitlement/{entitlementId}/seat | update seat for the active AZURE subscription
[**withdrawEntitlementCancellationRequest**](EntitlementApi.md#withdrawEntitlementCancellationRequest) | **POST** /org/{orgId}/entitlement/{entitlementId}/cancel/withdraw | withdraw entitlement cancellation request


# **addEntitlementCredit**
> AddEntitlementCreditResponse addEntitlementCredit(data)

Add the credit amount to the given Entitlement. The credit amount is accumulated & saved in the current Entitlement Term of the given Entitlement.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiAddEntitlementCreditRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiAddEntitlementCreditRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // RequestBody
  data: {
    creditAmountIncrement: 3.14,
    entitlementID: "entitlementID_example",
    entitlementTermID: "entitlementTermID_example",
    organizationID: "organizationID_example",
  },
};

const data = await apiInstance.addEntitlementCredit(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **AddEntitlementCreditParams**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**AddEntitlementCreditResponse**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request Error |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **adjustEntitlementRenewalUplift**
> WorkloadEntitlement adjustEntitlementRenewalUplift(body)

Reprice the pending renewal offer to a seller-chosen in-range uplift (AWS). Runs asynchronously; returns the entitlement.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiAdjustEntitlementRenewalUpliftRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiAdjustEntitlementRenewalUpliftRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Chosen uplift percentage
  body: {
    commitUplifts: {
      "key": "key_example",
    },
    dimensionUplifts: {
      "key": "key_example",
    },
    publish: true,
    upliftPercentage: "upliftPercentage_example",
  },
};

const data = await apiInstance.adjustEntitlementRenewalUplift(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **body** | **AwsRenewalAdjustUpliftInput**| Chosen uplift percentage |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **applyAddonToEntitlement**
> WorkloadEntitlement applyAddonToEntitlement(data)

Apply one billing addon to the given Entitlement. The entitlement status must be ACTIVE.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiApplyAddonToEntitlementRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiApplyAddonToEntitlementRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // RequestBody
  data: {
    amount: 3.14,
    chargeOn: new Date('1970-01-01T00:00:00.00Z'),
    description: "description_example",
    id: "id_example",
    name: "name_example",
  },
};

const data = await apiInstance.applyAddonToEntitlement(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **BillingAddonRecord**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Entitlement |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **approveEntitlement**
> WorkloadEntitlement approveEntitlement()

Approve the given Entitlement. Only applicable to the Azure or GCP Entitlements with the status of \"PENDING_START\". Return 200 if the entitlement is already active.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiApproveEntitlementRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiApproveEntitlementRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
};

const data = await apiInstance.approveEntitlement(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**404** | Not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **cancelEntitlement**
> WorkloadEntitlement cancelEntitlement()

Cancel the active subscription. Azure cancels immediately (no body); AWS submits a cancellation request and requires a JSON body with reasonCode.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiCancelEntitlementRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiCancelEntitlementRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Cancellation request body — reasonCode is required for AWS entitlements; ignored for Azure (optional)
  data: {
    description: "description_example",
    reasonCode: "reasonCode_example",
  },
};

const data = await apiInstance.cancelEntitlement(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **EntitlementCancellationRequestInput**| Cancellation request body — reasonCode is required for AWS entitlements; ignored for Azure |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | the canceled Entitlement |  -  |
**400** | Bad request error |  -  |
**404** | Not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createBillingRefundRequests**
> Array<OrmBillingRefundRequest> createBillingRefundRequests(data)

Request AWS Marketplace refunds (billing adjustments) on invoices of an AWS entitlement. Each item refunds part or all of one invoice; call ListBillingRefundInvoices first to find the invoices and the most each one allows.  - `items`: 1 to 5 entries, each with `originalInvoiceId` and `adjustmentAmount` (greater than 0, before tax, and no more than the invoice\'s `maxAdjustmentAmount`). `agreementId` names the billing term the invoice belongs to; omit it for the current term. `currencyCode` defaults to the entitlement\'s currency. The same invoice id may appear under two different billing terms, but not twice under one. - `reasonCode` (required): one of INCORRECT_TERMS_ACCEPTED, INCORRECT_METERING, TEST_ENVIRONMENT_CHARGES, ALTERNATIVE_PROCUREMENT_CHANNEL, UNINTENDED_RENEWAL, BUYER_DISSATISFACTION, OTHER. - `description`: required when `reasonCode` is OTHER; at most 500 characters of letters, digits, spaces, line breaks and `-`, `!`, `?`, `.`.  An AWS entitlement can be adjusted whatever its status, including a cancelled or expired agreement; AWS decides per invoice, and a request AWS refuses ends SUBMIT_FAILED or FAILED, with AWS\'s message when AWS gives one. A deleted entitlement returns 404. Invoices issued by AWS EMEA SARL (`kycRefundRestricted` in ListBillingRefundInvoices) are rejected: AWS requires a KYC-verified user with MFA, so adjust them in the AWS Marketplace console. An invoice that already has an adjustment in progress is rejected too.  The call returns the created requests in status DRAFT and submits them to AWS in the background. Read their progress with ListBillingRefundRequests: PENDING_SUBMIT, then PENDING once AWS accepts the request (or SUBMIT_FAILED), then COMPLETED or FAILED. A refund AWS has processed cannot be undone.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiCreateBillingRefundRequestsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiCreateBillingRefundRequestsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // RequestBody
  data: {
    description: "description_example",
    items: [
      {
        adjustmentAmount: 3.14,
        agreementId: "agreementId_example",
        currencyCode: "currencyCode_example",
        originalInvoiceId: "originalInvoiceId_example",
      },
    ],
    reasonCode: "INCORRECT_TERMS_ACCEPTED",
  },
};

const data = await apiInstance.createBillingRefundRequests(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **CreateBillingRefundRequestsRequest**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**Array<OrmBillingRefundRequest>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Created billing refund requests |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createEntitlement**
> WorkloadEntitlement createEntitlement(data)

Create a new entitlement for the given buyer & offer. Only applicable to non cloud billing partners.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiCreateEntitlementRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiCreateEntitlementRequest = {
    // Organization ID
  orgId: "orgId_example",
    // RequestBody
  data: {
    buyerId: "buyerId_example",
    endDate: new Date('1970-01-01T00:00:00.00Z'),
    offerId: "offerId_example",
    organizationId: "organizationId_example",
    startDate: new Date('1970-01-01T00:00:00.00Z'),
  },
};

const data = await apiInstance.createEntitlement(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **CreateEntitlementParams**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteEntitlementTerm**
> string deleteEntitlementTerm()

Delete the entitlement term by the given entitlement ID and entitlement term ID. Only allow to delete the divided entitlement term.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiDeleteEntitlementTermRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiDeleteEntitlementTermRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Entitlement Term ID
  entitlementTermId: "entitlementTermId_example",
};

const data = await apiInstance.deleteEntitlementTerm(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined
 **entitlementTermId** | [**string**] | Entitlement Term ID | defaults to undefined


### Return type

**string**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **divideEntitlementCommit**
> string divideEntitlementCommit(data)

Divide the commit equally from the given entitlement into sub entitlement terms based on the given time periods.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiDivideEntitlementCommitRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiDivideEntitlementCommitRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // RequestBody
  data: {
    commitAmount: 3.14,
    startDates: [
      new Date('1970-01-01T00:00:00.00Z'),
    ],
  },
};

const data = await apiInstance.divideEntitlementCommit(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **DivideEntitlementCommitParams**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**string**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getEntitlement**
> WorkloadEntitlement getEntitlement()

Get the entitlement by ID.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiGetEntitlementRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiGetEntitlementRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
};

const data = await apiInstance.getEntitlement(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**404** | Not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getEntitlementPdf**
> string getEntitlementPdf()

Returns a presigned S3 URL for the agreement PDF of the given AWS entitlement. The URL is valid for 24 hours. Returns 404 if no agreement PDF has been synced yet.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiGetEntitlementPdfRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiGetEntitlementPdfRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
};

const data = await apiInstance.getEntitlementPdf(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**string**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Presigned URL |  -  |
**400** | Bad request error |  -  |
**404** | Not found |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getEntitlementRenewalDraftOffer**
> WorkloadOffer getEntitlementRenewalDraftOffer()

Return the pending draft renewal offer as a WorkloadOffer so the seller can resume editing it (AWS). 404 when there is no draft.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiGetEntitlementRenewalDraftOfferRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiGetEntitlementRenewalDraftOfferRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
};

const data = await apiInstance.getEntitlementRenewalDraftOffer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadOffer**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getEntitlementTerm**
> WorkloadEntitlementTerm getEntitlementTerm()

Get the entitlement term by ID.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiGetEntitlementTermRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiGetEntitlementTermRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Entitlement Term ID
  entitlementTermId: "entitlementTermId_example",
};

const data = await apiInstance.getEntitlementTerm(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined
 **entitlementTermId** | [**string**] | Entitlement Term ID | defaults to undefined


### Return type

**WorkloadEntitlementTerm**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listBillingRefundInvoices**
> Array<RefundableInvoice> listBillingRefundInvoices()

List the invoices of an AWS entitlement that can still be refunded, for one billing term. Use it to pick the `invoiceId`, `agreementId` and amount for CreateBillingRefundRequests.  Each invoice carries `maxAdjustmentAmount`, the most that can still be refunded on it before tax; only invoices with an amount left are listed. An invoice with `kycRefundRestricted` true was issued by AWS EMEA SARL: AWS requires a KYC-verified user with MFA to refund it, so it cannot be refunded through this API and has to be adjusted in the AWS Marketplace console.  `agreementId` selects the billing term and must be one of this entitlement\'s terms; omit it for the current term. Billing adjustments are AWS only; any other entitlement returns 400. The entitlement\'s status does not matter: AWS decides per invoice which invoices can still be adjusted, including on a cancelled or expired agreement. A deleted entitlement returns 404.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiListBillingRefundInvoicesRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiListBillingRefundInvoicesRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Billing term\'s marketplace agreement id; defaults to the current term (optional)
  agreementId: "agreementId_example",
};

const data = await apiInstance.listBillingRefundInvoices(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined
 **agreementId** | [**string**] | Billing term\&#39;s marketplace agreement id; defaults to the current term | (optional) defaults to undefined


### Return type

**Array<RefundableInvoice>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Refundable invoices |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listBillingRefundRequests**
> CrudListBaseResponseOrmBillingRefundRequest listBillingRefundRequests()

List the refund requests of an entitlement, newest first, with filtering, sorting and pagination using the CRUD query language.  Use it to follow requests made with CreateBillingRefundRequests: `status` is DRAFT when created, PENDING_SUBMIT while it is being sent to AWS, SUBMIT_FAILED if AWS refused it, PENDING once AWS accepted it, then COMPLETED or FAILED when AWS has processed it.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiListBillingRefundRequestsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiListBillingRefundRequestsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Number of items per page (default 10, max 200) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // LISP-style filter expression (e.g., \'(= status \\ (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (e.g., \'creation_time:desc,status:asc\' or \'-creation_time,status\') (optional)
  s: "s_example",
};

const data = await apiInstance.listBillingRefundRequests(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 10, max 200) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., \&#39;(&#x3D; status \\ | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,status:asc\&#39; or \&#39;-creation_time,status\&#39;) | (optional) defaults to undefined


### Return type

**CrudListBaseResponseOrmBillingRefundRequest**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Paginated list of billing refund requests |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listEntitlementCancellationRequests**
> CrudListBaseResponseOrmEntitlementCancellationRequest listEntitlementCancellationRequests()

List entitlement cancellation requests with filtering, sorting, and pagination.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiListEntitlementCancellationRequestsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiListEntitlementCancellationRequestsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Number of items per page (default 10, max 200) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // LISP-style filter expression (e.g., \'(= status \\ (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (e.g., \'created_at:desc,status:asc\') (optional)
  s: "s_example",
};

const data = await apiInstance.listEntitlementCancellationRequests(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 10, max 200) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., \&#39;(&#x3D; status \\ | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;created_at:desc,status:asc\&#39;) | (optional) defaults to undefined


### Return type

**CrudListBaseResponseOrmEntitlementCancellationRequest**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Paginated list of entitlement cancellation requests |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listEntitlementTerms**
> Array<WorkloadEntitlementTerm> listEntitlementTerms()

List all Entitlement Terms of the given Entitlement.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiListEntitlementTermsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiListEntitlementTermsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
};

const data = await apiInstance.listEntitlementTerms(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**Array<WorkloadEntitlementTerm>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listEntitlements**
> Array<WorkloadEntitlement> listEntitlements()

List entitlements under the given organization with pagination and optional filters. NOTE: limit defaults to 1000 — always pass one. Use QueryEntitlements when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiListEntitlementsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiListEntitlementsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // filter by partner (optional)
  partner: "partner_example",
    // filter by productId (optional)
  productId: "productId_example",
    // filter by offerId (optional)
  offerId: "offerId_example",
    // filter by buyerId (optional)
  buyerId: "buyerId_example",
    // filter by externalId (optional)
  externalId: "externalId_example",
    // filter by awsAccountId of the entitlement buyer (optional)
  awsAccountId: "awsAccountId_example",
    // filter by hubspotDealId (optional)
  hubspotDealId: "hubspotDealId_example",
    // filter by salesforceOpportunityId (optional)
  salesforceOpportunityId: "salesforceOpportunityId_example",
    // filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces) (optional)
  dynamics365OpportunityId: "dynamics365OpportunityId_example",
    // List pagination size, default 1000, max value is 1000 (optional)
  limit: 1,
    // List pagination offset, default 0 (optional)
  offset: 1,
};

const data = await apiInstance.listEntitlements(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **partner** | [**string**] | filter by partner | (optional) defaults to undefined
 **productId** | [**string**] | filter by productId | (optional) defaults to undefined
 **offerId** | [**string**] | filter by offerId | (optional) defaults to undefined
 **buyerId** | [**string**] | filter by buyerId | (optional) defaults to undefined
 **externalId** | [**string**] | filter by externalId | (optional) defaults to undefined
 **awsAccountId** | [**string**] | filter by awsAccountId of the entitlement buyer | (optional) defaults to undefined
 **hubspotDealId** | [**string**] | filter by hubspotDealId | (optional) defaults to undefined
 **salesforceOpportunityId** | [**string**] | filter by salesforceOpportunityId | (optional) defaults to undefined
 **dynamics365OpportunityId** | [**string**] | filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces) | (optional) defaults to undefined
 **limit** | [**number**] | List pagination size, default 1000, max value is 1000 | (optional) defaults to undefined
 **offset** | [**number**] | List pagination offset, default 0 | (optional) defaults to undefined


### Return type

**Array<WorkloadEntitlement>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **optOutEntitlementRenewal**
> WorkloadEntitlement optOutEntitlementRenewal()

Expire the pending renewal offer so the agreement does not auto-renew (AWS). Runs asynchronously; returns the entitlement.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiOptOutEntitlementRenewalRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiOptOutEntitlementRenewalRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
};

const data = await apiInstance.optOutEntitlementRenewal(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **queryEntitlements**
> CrudListBaseResponseOrmWorkloadEntitlement queryEntitlements()

Query entitlements with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiQueryEntitlementsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiQueryEntitlementsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Number of items per page (default 10, max 1000) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // LISP-style filter expression (e.g., \'(= status \\ (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (e.g., \'creation_time:desc,product_id:asc\' or \'-creation_time,product_id\') (optional)
  s: "s_example",
};

const data = await apiInstance.queryEntitlements(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 10, max 1000) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., \&#39;(&#x3D; status \\ | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,product_id:asc\&#39; or \&#39;-creation_time,product_id\&#39;) | (optional) defaults to undefined


### Return type

**CrudListBaseResponseOrmWorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Paginated list of entitlements |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **scheduleEntitlementCancellation**
> WorkloadEntitlement scheduleEntitlementCancellation(data)

Schedule the cancellation of the given Entitlement.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiScheduleEntitlementCancellationRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiScheduleEntitlementCancellationRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // RequestBody
  data: {
    cancelDate: new Date('1970-01-01T00:00:00.00Z'),
    creationDate: new Date('1970-01-01T00:00:00.00Z'),
    note: "note_example",
    type: ,
  },
};

const data = await apiInstance.scheduleEntitlementCancellation(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **CancellationSchedule**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **unscheduleEntitlementCancellation**
> WorkloadEntitlement unscheduleEntitlementCancellation()

Unschedule the cancellation of the given Entitlement.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiUnscheduleEntitlementCancellationRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiUnscheduleEntitlementCancellationRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
};

const data = await apiInstance.unscheduleEntitlementCancellation(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateEntitlementMetaInfo**
> WorkloadMetaInfo updateEntitlementMetaInfo(data)

Update the meta info of the given entitlement.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiUpdateEntitlementMetaInfoRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiUpdateEntitlementMetaInfoRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Entitlement meta info to update
  data: {
    aceApnCrmUniqueIdentifier: "aceApnCrmUniqueIdentifier_example",
    approvalInfo: ,
    awsCppoAcknowledgments: [
      {},
    ],
    awsRenewalAdjustedUplift: ,
    awsSaasProductDimensions: [
      {
        description: "description_example",
        key: "key_example",
        length: 1,
        name: "name_example",
        rate: 3.14,
        timeUnit: "DAY",
        types: [
          "types_example",
        ],
        unit: "unit_example",
      },
    ],
    azureBillingAccountID: "azureBillingAccountID_example",
    azureOriginalOfferIDForUpgrade: "azureOriginalOfferIDForUpgrade_example",
    backfillLinks: {
      "key": "key_example",
    },
    baseAgreementId: "baseAgreementId_example",
    baseEntitlementExternalId: "baseEntitlementExternalId_example",
    bulkLinkSyncedAt: new Date('1970-01-01T00:00:00.00Z'),
    buyerCommitQuantities: {
      "key": 1,
    },
    buyerIds: [
      "buyerIds_example",
    ],
    chargebeeSubscriptionID: "chargebeeSubscriptionID_example",
    contacts: [
      {
        company: "company_example",
        email: "email_example",
        name: "name_example",
      },
    ],
    cosellReferralId: "cosellReferralId_example",
    cppoInOfferId: "cppoInOfferId_example",
    cppoOfferId: "cppoOfferId_example",
    cppoOutOfferId: "cppoOutOfferId_example",
    createRetryAttempts: 1,
    createdByEmail: "createdByEmail_example",
    createdBySource: ,
    customMetaInfo: {
      "key": "key_example",
    },
    discount: 0,
    dynamics365OpportunityId: "dynamics365OpportunityId_example",
    enableTestUsageMetering: true,
    entitlementCancellationSchedule: ,
    errorMessages: [
      "errorMessages_example",
    ],
    gcpBillingAccountID: "gcpBillingAccountID_example",
    hubspotDealId: "hubspotDealId_example",
    internalNote: "internalNote_example",
    isAgreementBasedOffer: true,
    isAzureUpgradeOffer: true,
    isGrossRevenueFullSync: true,
    isRenewalOffer: true,
    isReplacementOffer: true,
    lastModifiedBy: ,
    nextCreateRetryAt: new Date('1970-01-01T00:00:00.00Z'),
    notifications: [
      {
        action: "",
        ccContactIds: [
          "ccContactIds_example",
        ],
        channels: [
          "EMAIL",
        ],
        contactEmails: [
          "contactEmails_example",
        ],
        contactIds: [
          "contactIds_example",
        ],
        createdBy: ,
        createdBySource: ,
        customFields: {},
        entityID: "entityID_example",
        entityName: "entityName_example",
        entityStatus: "entityStatus_example",
        entityType: "",
        eventID: "eventID_example",
        eventStatus: ,
        info: {},
        isActionItem: true,
        lastUpdateTime: new Date('1970-01-01T00:00:00.00Z'),
        message: "message_example",
        organizationID: "organizationID_example",
        partner: ,
        priority: ,
        requireAudit: true,
        timestamp: new Date('1970-01-01T00:00:00.00Z'),
        title: "title_example",
        trackEvents: [
          {
            action: "OPEN_EMAIL",
            contactId: "contactId_example",
            timestamp: new Date('1970-01-01T00:00:00.00Z'),
          },
        ],
        version: 1,
      },
    ],
    offerAcceptDate: new Date('1970-01-01T00:00:00.00Z'),
    offerCreationSuccessDate: new Date('1970-01-01T00:00:00.00Z'),
    orbAppliedCreditLedgerEntries: {
      "key": 3.14,
    },
    originalEulaInfo: ,
    overrideDuplicateActiveOfferSameProduct: true,
    prettifiedErrorMessages: [
      "prettifiedErrorMessages_example",
    ],
    renewalOfferType: ,
    replacedOfferEndTime: new Date('1970-01-01T00:00:00.00Z'),
    replacedOfferPaymentRecurrence: "replacedOfferPaymentRecurrence_example",
    replacedOfferResourceName: "replacedOfferResourceName_example",
    replacedResellerPrivateOfferPlan: "replacedResellerPrivateOfferPlan_example",
    replacedStandardOfferResourceName: "replacedStandardOfferResourceName_example",
    resellerIds: [
      "resellerIds_example",
    ],
    salesforceAccountId: "salesforceAccountId_example",
    salesforceEntitlementURL: "salesforceEntitlementURL_example",
    salesforceOpportunityId: "salesforceOpportunityId_example",
    salesforceQuoteId: "salesforceQuoteId_example",
    sourceOfferCancelAfterPublishAt: new Date('1970-01-01T00:00:00.00Z'),
    sourceOfferCancelAfterPublishError: "sourceOfferCancelAfterPublishError_example",
    sourceOfferCancelAfterPublishStatus: "sourceOfferCancelAfterPublishStatus_example",
    sourceOfferIdToCancelAfterPublish: "sourceOfferIdToCancelAfterPublish_example",
    supersededByOffers: [
      {
        id: "id_example",
        name: "name_example",
      },
    ],
    testUsageMeteringEndTime: new Date('1970-01-01T00:00:00.00Z'),
    updateMessage: "updateMessage_example",
    warningMessages: [
      "warningMessages_example",
    ],
  },
};

const data = await apiInstance.updateEntitlementMetaInfo(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadMetaInfo**| Entitlement meta info to update |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadMetaInfo**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateEntitlementName**
> WorkloadEntitlement updateEntitlementName(data)

Update the name of the given Entitlement.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiUpdateEntitlementNameRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiUpdateEntitlementNameRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // UpdateEntitlementNameParams
  data: {
    id: "id_example",
    name: "name_example",
    organizationID: "organizationID_example",
  },
};

const data = await apiInstance.updateEntitlementName(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **LibUpdateEntitlementNameParams**| UpdateEntitlementNameParams |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateEntitlementPriceModel**
> WorkloadEntitlement updateEntitlementPriceModel(data)

Update the price model of the given entitlement, such as recurring commits, billable dimensions. Only applicable to non cloud billing partners.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiUpdateEntitlementPriceModelRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiUpdateEntitlementPriceModelRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Entitlement price model update params
  data: {
    applyTime: new Date('1970-01-01T00:00:00.00Z'),
    billableDimensions: [
      {
        billableMetricId: "billableMetricId_example",
        category: ,
        description: "description_example",
        discount: ,
        length: 1,
        minimumCommit: 3.14,
        minimumCommitProrata: true,
        minimumCommitScope: ,
        name: "name_example",
        priceModelBasic: ,
        priceModelBulk: ,
        priceModelMatrix: ,
        priceModelPercentage: ,
        priceModelTiered: ,
        priceModelTieredPercentage: ,
        priceModelVolume: ,
        timeUnit: ,
      },
    ],
    commits: [
      {
        buyerQuantityConfigurable: true,
        category: "category_example",
        description: "description_example",
        isUserCreated: true,
        key: "key_example",
        length: 1,
        maximumUsers: 1,
        minimumUsers: 1,
        name: "name_example",
        quantity: 1,
        rate: 3.14,
        term: "term_example",
        termEndTime: new Date('1970-01-01T00:00:00.00Z'),
        timeUnit: ,
        type: ,
        types: [
          "types_example",
        ],
      },
    ],
  },
};

const data = await apiInstance.updateEntitlementPriceModel(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **UpdateEntitlementPriceModelParams**| Entitlement price model update params |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateEntitlementSeat**
> WorkloadEntitlement updateEntitlementSeat()

Update the seat number for the active AZURE subscription.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiUpdateEntitlementSeatRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiUpdateEntitlementSeatRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // New seat number
  newSeat: 1,
};

const data = await apiInstance.updateEntitlementSeat(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined
 **newSeat** | [**number**] | New seat number | defaults to undefined


### Return type

**WorkloadEntitlement**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | the original entitlement before the seat update |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **withdrawEntitlementCancellationRequest**
> OrmEntitlementCancellationRequest withdrawEntitlementCancellationRequest(data)

Withdraw an entitlement cancellation request.

### Example


```typescript
import { createConfiguration, EntitlementApi } from '';
import type { EntitlementApiWithdrawEntitlementCancellationRequestRequest } from '';

const configuration = createConfiguration();
const apiInstance = new EntitlementApi(configuration);

const request: EntitlementApiWithdrawEntitlementCancellationRequestRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Entitlement ID
  entitlementId: "entitlementId_example",
    // Withdraw request body
  data: {
    cancellationReason: "cancellationReason_example",
  },
};

const data = await apiInstance.withdrawEntitlementCancellationRequest(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **EntitlementCancellationRequestWithdraw**| Withdraw request body |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Entitlement ID | defaults to undefined


### Return type

**OrmEntitlementCancellationRequest**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


