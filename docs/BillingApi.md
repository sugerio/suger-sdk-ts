# .BillingApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createRefund**](BillingApi.md#createRefund) | **POST** /org/{orgId}/buyer/{buyerId}/paymentTransaction/{paymentTransactionId}/refund | create refund
[**getInvoice**](BillingApi.md#getInvoice) | **GET** /org/{orgId}/invoice/{invoiceId} | get invoice
[**issueInvoice**](BillingApi.md#issueInvoice) | **PATCH** /org/{orgId}/invoice/{invoiceId}/issue | issue invoice
[**listInvoices**](BillingApi.md#listInvoices) | **GET** /org/{orgId}/invoice | list invoices
[**listPaymentTransactions**](BillingApi.md#listPaymentTransactions) | **GET** /org/{orgId}/paymentTransaction | list payment transactions
[**listRefundOfPaymentTransaction**](BillingApi.md#listRefundOfPaymentTransaction) | **GET** /org/{orgId}/buyer/{buyerId}/paymentTransaction/{paymentTransactionId}/refund | list refunds
[**payInvoice**](BillingApi.md#payInvoice) | **PATCH** /org/{orgId}/invoice/{invoiceId}/pay | pay invoice
[**previewInvoiceEmail**](BillingApi.md#previewInvoiceEmail) | **GET** /org/{orgId}/invoice/{invoiceId}/preview | preview invoice email
[**updateInvoiceInfo**](BillingApi.md#updateInvoiceInfo) | **PATCH** /org/{orgId}/invoice/{invoiceId}/info | update invoice info
[**voidInvoice**](BillingApi.md#voidInvoice) | **PATCH** /org/{orgId}/invoice/{invoiceId}/void | void invoice


# **createRefund**
> BillingPaymentTransaction createRefund()

create refund on the payment transaction, support partial refunds multiple times.

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiCreateRefundRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiCreateRefundRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Buyer ID
  buyerId: "buyerId_example",
    // Payment transaction ID
  paymentTransactionId: "paymentTransactionId_example",
    // Refund amount
  amount: 3.14,
};

const data = await apiInstance.createRefund(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **buyerId** | [**string**] | Buyer ID | defaults to undefined
 **paymentTransactionId** | [**string**] | Payment transaction ID | defaults to undefined
 **amount** | [**number**] | Refund amount | defaults to undefined


### Return type

**BillingPaymentTransaction**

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

# **getInvoice**
> BillingInvoice getInvoice()

Get the invoice by ID

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiGetInvoiceRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiGetInvoiceRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Invoice ID
  invoiceId: "invoiceId_example",
};

const data = await apiInstance.getInvoice(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **invoiceId** | [**string**] | Invoice ID | defaults to undefined


### Return type

**BillingInvoice**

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

# **issueInvoice**
> BillingInvoice issueInvoice()

Issue the invoice immediately. It can be used for manual issue or reissue invoice.

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiIssueInvoiceRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiIssueInvoiceRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Invoice ID
  invoiceId: "invoiceId_example",
    // List of Contact IDs (optional)
  contactIds: [
    "contactIds_example",
  ],
};

const data = await apiInstance.issueInvoice(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **contactIds** | **Array<string>**| List of Contact IDs |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **invoiceId** | [**string**] | Invoice ID | defaults to undefined


### Return type

**BillingInvoice**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | the issued Invoice |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listInvoices**
> Array<BillingInvoice> listInvoices()

List the organization\'s invoices, optionally filtered by entitlement, buyer and status. limit and offset are not applied: every matching invoice is returned.

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiListInvoicesRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiListInvoicesRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Optional, filter by the entitlement ID (optional)
  entitlementId: "entitlementId_example",
    // Optional, filter by the given buyer ID (optional)
  buyerId: "buyerId_example",
    // Optional, filter by invoice status (case-insensitive); if not provided, invoices of every status are returned (optional)
  status: "DRAFT",
    // Not applied; every matching invoice is returned (optional)
  limit: 1,
    // Not applied; every matching invoice is returned (optional)
  offset: 1,
};

const data = await apiInstance.listInvoices(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **entitlementId** | [**string**] | Optional, filter by the entitlement ID | (optional) defaults to undefined
 **buyerId** | [**string**] | Optional, filter by the given buyer ID | (optional) defaults to undefined
 **status** | [**&#39;DRAFT&#39; | &#39;FINALIZED&#39; | &#39;PAID&#39; | &#39;WRITTEN_OFF&#39; | &#39;CANCELED&#39; | &#39;DELETED&#39; | &#39;&#39;**]**Array<&#39;DRAFT&#39; &#124; &#39;FINALIZED&#39; &#124; &#39;PAID&#39; &#124; &#39;WRITTEN_OFF&#39; &#124; &#39;CANCELED&#39; &#124; &#39;DELETED&#39; &#124; &#39;&#39;>** | Optional, filter by invoice status (case-insensitive); if not provided, invoices of every status are returned | (optional) defaults to undefined
 **limit** | [**number**] | Not applied; every matching invoice is returned | (optional) defaults to undefined
 **offset** | [**number**] | Not applied; every matching invoice is returned | (optional) defaults to undefined


### Return type

**Array<BillingInvoice>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error, including a failure to list the invoices |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listPaymentTransactions**
> PaymentTransactionListPaymentTransactionsResponse listPaymentTransactions()

List payment transactions with pagination and filters

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiListPaymentTransactionsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiListPaymentTransactionsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Optional, filter by the given buyer ID (optional)
  buyerId: "buyerId_example",
    // Optional, filter by the given entitlement ID (optional)
  entitlementId: "entitlementId_example",
    // Optional, filter by the given invoice ID (optional)
  invoiceId: "invoiceId_example",
    // Optional, filter by status (optional)
  status: "PENDING",
    // Optional, filter by transaction type (optional)
  type: "CHARGE",
    // List pagination size, default 1000, max value is 1000 (optional)
  limit: 1,
    // List pagination offset, default 0 (optional)
  offset: 1,
};

const data = await apiInstance.listPaymentTransactions(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **buyerId** | [**string**] | Optional, filter by the given buyer ID | (optional) defaults to undefined
 **entitlementId** | [**string**] | Optional, filter by the given entitlement ID | (optional) defaults to undefined
 **invoiceId** | [**string**] | Optional, filter by the given invoice ID | (optional) defaults to undefined
 **status** | [**&#39;PENDING&#39; | &#39;PROCESSING&#39; | &#39;SUCCESS&#39; | &#39;FAILED&#39;**]**Array<&#39;PENDING&#39; &#124; &#39;PROCESSING&#39; &#124; &#39;SUCCESS&#39; &#124; &#39;FAILED&#39;>** | Optional, filter by status | (optional) defaults to undefined
 **type** | [**&#39;CHARGE&#39; | &#39;REFUND&#39; | &#39;CREDIT_MEMO&#39;**]**Array<&#39;CHARGE&#39; &#124; &#39;REFUND&#39; &#124; &#39;CREDIT_MEMO&#39;>** | Optional, filter by transaction type | (optional) defaults to undefined
 **limit** | [**number**] | List pagination size, default 1000, max value is 1000 | (optional) defaults to undefined
 **offset** | [**number**] | List pagination offset, default 0 | (optional) defaults to undefined


### Return type

**PaymentTransactionListPaymentTransactionsResponse**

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

# **listRefundOfPaymentTransaction**
> Array<BillingPaymentTransaction> listRefundOfPaymentTransaction()

list refunds of the payment transactions.

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiListRefundOfPaymentTransactionRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiListRefundOfPaymentTransactionRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Buyer ID
  buyerId: "buyerId_example",
    // Payment transaction ID
  paymentTransactionId: "paymentTransactionId_example",
};

const data = await apiInstance.listRefundOfPaymentTransaction(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **buyerId** | [**string**] | Buyer ID | defaults to undefined
 **paymentTransactionId** | [**string**] | Payment transaction ID | defaults to undefined


### Return type

**Array<BillingPaymentTransaction>**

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

# **payInvoice**
> BillingInvoice payInvoice()

Initiate the payment for the invoice immediately. It can be used for manual payment or retry payment.

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiPayInvoiceRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiPayInvoiceRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Invoice ID
  invoiceId: "invoiceId_example",
};

const data = await apiInstance.payInvoice(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **invoiceId** | [**string**] | Invoice ID | defaults to undefined


### Return type

**BillingInvoice**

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

# **previewInvoiceEmail**
> string previewInvoiceEmail()

Returns the preview HTML content of the invoice issued email.

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiPreviewInvoiceEmailRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiPreviewInvoiceEmailRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Invoice ID
  invoiceId: "invoiceId_example",
};

const data = await apiInstance.previewInvoiceEmail(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **invoiceId** | [**string**] | Invoice ID | defaults to undefined


### Return type

**string**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/html


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | HTML content of the invoice issued email |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateInvoiceInfo**
> BillingInvoiceInfo updateInvoiceInfo(data)

Update a draft invoice. Only dueDate, the overall discount (discountType and discountAmount) and memo can be updated.

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiUpdateInvoiceInfoRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiUpdateInvoiceInfoRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Invoice ID
  invoiceId: "invoiceId_example",
    // Update Invoice Info Request Params
  data: {
    discountAmount: 3.14,
    discountType: ,
    dueDate: new Date('1970-01-01T00:00:00.00Z'),
    memo: "memo_example",
  },
};

const data = await apiInstance.updateInvoiceInfo(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **UpdateInvoiceInfoRequest**| Update Invoice Info Request Params |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **invoiceId** | [**string**] | Invoice ID | defaults to undefined


### Return type

**BillingInvoiceInfo**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Updated Invoice info |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **voidInvoice**
> BillingInvoice voidInvoice()

Void the invoice. It can be used for manual void or cancel the invoice.

### Example


```typescript
import { createConfiguration, BillingApi } from '';
import type { BillingApiVoidInvoiceRequest } from '';

const configuration = createConfiguration();
const apiInstance = new BillingApi(configuration);

const request: BillingApiVoidInvoiceRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Invoice ID
  invoiceId: "invoiceId_example",
};

const data = await apiInstance.voidInvoice(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **invoiceId** | [**string**] | Invoice ID | defaults to undefined


### Return type

**BillingInvoice**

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


