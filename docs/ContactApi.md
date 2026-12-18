# .ContactApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**addContactToBuyer**](ContactApi.md#addContactToBuyer) | **POST** /org/{orgId}/contact/{contactId}/buyer/{buyerId} | add contact to buyer
[**addContactToOffer**](ContactApi.md#addContactToOffer) | **POST** /org/{orgId}/contact/{contactId}/offer/{offerId} | add contact to offer
[**batchCreateContacts**](ContactApi.md#batchCreateContacts) | **POST** /org/{orgId}/contact/batch | batch create contacts
[**createContact**](ContactApi.md#createContact) | **POST** /org/{orgId}/contact | create contact
[**getContact**](ContactApi.md#getContact) | **GET** /org/{orgId}/contact/{contactId} | get contact
[**listContacts**](ContactApi.md#listContacts) | **GET** /org/{orgId}/contact | list contacts
[**queryContacts**](ContactApi.md#queryContacts) | **GET** /org/{orgId}/contact/query | query contacts
[**removeContactFromBuyer**](ContactApi.md#removeContactFromBuyer) | **DELETE** /org/{orgId}/contact/{contactId}/buyer/{buyerId} | remove contact from buyer
[**removeContactFromOffer**](ContactApi.md#removeContactFromOffer) | **DELETE** /org/{orgId}/contact/{contactId}/offer/{offerId} | remove contact from offer
[**updateContact**](ContactApi.md#updateContact) | **PATCH** /org/{orgId}/contact/{contactId} | update contact
[**updateContactTags**](ContactApi.md#updateContactTags) | **PATCH** /org/{orgId}/contact/{contactId}/tag | update contact tags


# **addContactToBuyer**
> IdentityBuyer addContactToBuyer()

add contact to buyer by the given organization, buyer id and contact id.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiAddContactToBuyerRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiAddContactToBuyerRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Buyer ID
  buyerId: "buyerId_example",
    // Contact ID
  contactId: "contactId_example",
};

const data = await apiInstance.addContactToBuyer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **buyerId** | [**string**] | Buyer ID | defaults to undefined
 **contactId** | [**string**] | Contact ID | defaults to undefined


### Return type

**IdentityBuyer**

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

# **addContactToOffer**
> string addContactToOffer()

Add the contact to the offer\'s contacts. Both the offer and the contact must exist in the organization. Adding a contact that is already on the offer changes nothing.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiAddContactToOfferRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiAddContactToOfferRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Contact ID
  contactId: "contactId_example",
    // Offer ID
  offerId: "offerId_example",
};

const data = await apiInstance.addContactToOffer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **contactId** | [**string**] | Contact ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined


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
**200** | The updated offer as JSON, or null when the contact was already on the offer |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **batchCreateContacts**
> Array<Array<IdentityContact>> batchCreateContacts(data)

Create up to 100 contacts under the given organization. Every contact needs an emailAddress; more than 100 contacts, or a contact without an emailAddress, returns 400. If an email address already exists, return the existing contact. Contacts are created one at a time in order, so a contact without an emailAddress or an error partway through leaves the contacts before it created.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiBatchCreateContactsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiBatchCreateContactsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // RequestBody
  data: [
    {
      companyContactId: "companyContactId_example",
      creationTime: new Date('1970-01-01T00:00:00.00Z'),
      emailAddress: "emailAddress_example",
      id: "id_example",
      info: {
        companyLocation: "companyLocation_example",
        companyName: "companyName_example",
        cosellPartnerMetrics: ,
        country: "country_example",
        enrichedContactInfo: ,
        lastModifiedBy: "lastModifiedBy_example",
        partner: "",
        phoneNumber: "phoneNumber_example",
        role: "role_example",
        salesforceAccountIds: [
          "salesforceAccountIds_example",
        ],
        salesforceOpportunityIds: [
          "salesforceOpportunityIds_example",
        ],
        sources: [
          "sources_example",
        ],
      },
      lastUpdateTime: new Date('1970-01-01T00:00:00.00Z'),
      name: "name_example",
      organizationID: "organizationID_example",
      tags: [
        "tags_example",
      ],
    },
  ],
};

const data = await apiInstance.batchCreateContacts(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **Array<IdentityContact>**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**Array<Array<IdentityContact>>**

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

# **createContact**
> IdentityContact createContact(data)

Create a contact under the given organization. emailAddress is required (400 without it) and is stored in lower case. If the email address already exists, return the existing contact.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiCreateContactRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiCreateContactRequest = {
    // Organization ID
  orgId: "orgId_example",
    // RequestBody
  data: {
    companyContactId: "companyContactId_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    emailAddress: "emailAddress_example",
    id: "id_example",
    info: {
      companyLocation: "companyLocation_example",
      companyName: "companyName_example",
      cosellPartnerMetrics: ,
      country: "country_example",
      enrichedContactInfo: ,
      lastModifiedBy: "lastModifiedBy_example",
      partner: "",
      phoneNumber: "phoneNumber_example",
      role: "role_example",
      salesforceAccountIds: [
        "salesforceAccountIds_example",
      ],
      salesforceOpportunityIds: [
        "salesforceOpportunityIds_example",
      ],
      sources: [
        "sources_example",
      ],
    },
    lastUpdateTime: new Date('1970-01-01T00:00:00.00Z'),
    name: "name_example",
    organizationID: "organizationID_example",
    tags: [
      "tags_example",
    ],
  },
};

const data = await apiInstance.createContact(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **IdentityContact**| RequestBody |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**IdentityContact**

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

# **getContact**
> IdentityContact getContact()

Get the Contact by the given contact ID.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiGetContactRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiGetContactRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Contact ID
  contactId: "contactId_example",
};

const data = await apiInstance.getContact(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **contactId** | [**string**] | Contact ID | defaults to undefined


### Return type

**IdentityContact**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | The contact |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listContacts**
> Array<IdentityContact> listContacts()

List all contacts under the given organization. If contactIds parameter is provided, return only those specific contacts. Results come back in no particular order and this operation takes no sort parameter, so it cannot answer \"top N by ...\" questions; QueryContacts covers ordering, numeric comparisons, and the co-sell metric fields such as open pipeline.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiListContactsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiListContactsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Comma-separated list of contact IDs to fetch specific contacts, up to 100 IDs (optional)
  contactIds: "contactIds_example",
    // Email domain to filter contacts (optional)
  emailDomain: "emailDomain_example",
    // Keyword to search contacts by name or email, at most 100 bytes (optional)
  keyword: "keyword_example",
    // List pagination size, default 1000, max value is 1000 (ignored when contactIds is provided) (optional)
  limit: 1,
    // List pagination offset, default 0 (ignored when contactIds is provided) (optional)
  offset: 1,
};

const data = await apiInstance.listContacts(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **contactIds** | [**string**] | Comma-separated list of contact IDs to fetch specific contacts, up to 100 IDs | (optional) defaults to undefined
 **emailDomain** | [**string**] | Email domain to filter contacts | (optional) defaults to undefined
 **keyword** | [**string**] | Keyword to search contacts by name or email, at most 100 bytes | (optional) defaults to undefined
 **limit** | [**number**] | List pagination size, default 1000, max value is 1000 (ignored when contactIds is provided) | (optional) defaults to undefined
 **offset** | [**number**] | List pagination offset, default 0 (ignored when contactIds is provided) | (optional) defaults to undefined


### Return type

**Array<IdentityContact>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error: more than 100 contactIds, a limit outside 1-1000, a negative offset, or a keyword longer than 100 bytes |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **queryContacts**
> CrudListBaseResponseOrmIdentityContact queryContacts()

Query contacts with filtering, sorting, and pagination using the CRUD query language. Use it to rank or narrow contacts by a stored value, such as the top 10 AWS sales reps by open pipeline. Filtering and sorting are applied across the whole result set before pagination, so page 1 holds the global top N. Filters go in q, with qs=json selecting a tree of {\"operator\",\"field\",\"value\"} nodes combined by and/or; operators include =, !=, >, >=, <, <=, between, in, like, ilike, contains, exists and is_null. Sorts go in s, with ss=json selecting [{\"field\":\"...\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}]. Set type=numeric when ordering by a number, so 1000000 orders above 72000, and nullsLast=true so contacts with no value for that field collect at the end in both directions. Set type=numeric only on a field that holds numbers: a numeric sort over text values is rejected with an invalid-input-syntax error, so order text fields with the default type=text. Cloud partner reps carry co-sell metrics under info.cosellPartnerMetrics: accountCount, inboundReferralCount, outboundReferralCount, closedWonCount, closedLostCount, successRate (win rate from 0 to 100), lastActiveTime, managedDomains, industries, plus pipeline and closedWonAmount. Those last two are objects keyed by currency, so address one currency per query, as in info.cosellPartnerMetrics.pipeline.USD; a contact whose pipeline is held in another currency will not match. A cloud partner rep is identified by the tags array, which carries \"partner\" together with one of \"aws\", \"azure\" or \"gcp\". The console\'s Cloud Contacts view narrows further to reps holding a cloud-provider email address, so include that clause to reproduce the same set of rows it shows. Worked example for the top 10 AWS reps by open pipeline: qs=json, q={\"operator\":\"and\",\"args\":[{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"partner\"},{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"aws\"},{\"operator\":\"ilike\",\"field\":\"email_address\",\"value\":\"@amazon.\"}]}, ss=json, s=[{\"field\":\"info.cosellPartnerMetrics.pipeline.USD\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}], page_size=10. ListContacts looks contacts up by keyword, email domain, or explicit IDs and returns them without ordering; ordering and the metric fields described above are available on this operation.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiQueryContactsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiQueryContactsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Number of items per page (default 10, max 1000) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // Filter expression in the format specified by qs param. Numeric comparisons (>, >=, <, <=, between) on a numeric field are compared as numbers whether the value is sent as a JSON number or as a string. (optional)
  q: "q_example",
    // Sort expression in the format specified by ss param. With ss=json this is a list of objects carrying field, direction (ASC or DESC), type (numeric, timestamp or text) and nullsLast; see this operation\'s description for a worked example. (optional)
  s: "s_example",
    // Query style: \'json\' or \'lisp\' (default \'lisp\') (optional)
  qs: "qs_example",
    // Sort style: \'json\' or \'simple\' (default \'simple\'). Use \'json\' to set type=numeric and nullsLast, which the \'simple\' style cannot express. (optional)
  ss: "ss_example",
};

const data = await apiInstance.queryContacts(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 10, max 1000) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **q** | [**string**] | Filter expression in the format specified by qs param. Numeric comparisons (&gt;, &gt;&#x3D;, &lt;, &lt;&#x3D;, between) on a numeric field are compared as numbers whether the value is sent as a JSON number or as a string. | (optional) defaults to undefined
 **s** | [**string**] | Sort expression in the format specified by ss param. With ss&#x3D;json this is a list of objects carrying field, direction (ASC or DESC), type (numeric, timestamp or text) and nullsLast; see this operation\&#39;s description for a worked example. | (optional) defaults to undefined
 **qs** | [**string**] | Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;) | (optional) defaults to undefined
 **ss** | [**string**] | Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;). Use \&#39;json\&#39; to set type&#x3D;numeric and nullsLast, which the \&#39;simple\&#39; style cannot express. | (optional) defaults to undefined


### Return type

**CrudListBaseResponseOrmIdentityContact**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Paginated list of contacts |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **removeContactFromBuyer**
> string removeContactFromBuyer()

remove contact from buyer by the given organization, buyer id and contact id.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiRemoveContactFromBuyerRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiRemoveContactFromBuyerRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Buyer ID
  buyerId: "buyerId_example",
    // Contact ID
  contactId: "contactId_example",
};

const data = await apiInstance.removeContactFromBuyer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **buyerId** | [**string**] | Buyer ID | defaults to undefined
 **contactId** | [**string**] | Contact ID | defaults to undefined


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
**200** | empty string if success |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **removeContactFromOffer**
> string removeContactFromOffer()

remove contact from offer by given organization, offer id and contact id.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiRemoveContactFromOfferRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiRemoveContactFromOfferRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Contact ID
  contactId: "contactId_example",
    // Offer ID
  offerId: "offerId_example",
};

const data = await apiInstance.removeContactFromOffer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **contactId** | [**string**] | Contact ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined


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
**200** | empty string if success |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateContact**
> IdentityContact updateContact(data)

Update the contact for the given organization and contact ID. This endpoint supports partial updates. Only the fields provided in the request body will be updated. To clear a field, provide it with an empty value.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiUpdateContactRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiUpdateContactRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Contact ID
  contactId: "contactId_example",
    // Request Body
  data: {
    companyContactId: "companyContactId_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    emailAddress: "emailAddress_example",
    id: "id_example",
    info: {
      companyLocation: "companyLocation_example",
      companyName: "companyName_example",
      cosellPartnerMetrics: ,
      country: "country_example",
      enrichedContactInfo: ,
      lastModifiedBy: "lastModifiedBy_example",
      partner: "",
      phoneNumber: "phoneNumber_example",
      role: "role_example",
      salesforceAccountIds: [
        "salesforceAccountIds_example",
      ],
      salesforceOpportunityIds: [
        "salesforceOpportunityIds_example",
      ],
      sources: [
        "sources_example",
      ],
    },
    lastUpdateTime: new Date('1970-01-01T00:00:00.00Z'),
    name: "name_example",
    organizationID: "organizationID_example",
    tags: [
      "tags_example",
    ],
  },
};

const data = await apiInstance.updateContact(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **IdentityContact**| Request Body |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **contactId** | [**string**] | Contact ID | defaults to undefined


### Return type

**IdentityContact**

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

# **updateContactTags**
> Array<string> updateContactTags(data)

Update the tags for a contact. Tags must be alphabetic strings, max 10 characters each, max 5 tags total.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiUpdateContactTagsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiUpdateContactTagsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Contact ID
  contactId: "contactId_example",
    // Request Body
  data: {
    tags: [
      "tags_example",
    ],
  },
};

const data = await apiInstance.updateContactTags(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **UpdateContactTagsRequest**| Request Body |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **contactId** | [**string**] | Contact ID | defaults to undefined


### Return type

**Array<string>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully validated and updated tags |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


