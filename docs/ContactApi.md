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

add contact to offer by the given organization, offer id and contact id.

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
**200** | empty string if success |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **batchCreateContacts**
> Array<Array<IdentityContact>> batchCreateContacts(data)

Create multiple contacts under the given organization. If an email address already exists, return the existing contact.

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
      creationTime: "creationTime_example",
      emailAddress: "emailAddress_example",
      id: "id_example",
      info: {
        companyLocation: "companyLocation_example",
        companyName: "companyName_example",
        enrichedContactInfo: ,
        lastModifiedBy: "lastModifiedBy_example",
        partner: "",
        phoneNumber: "phoneNumber_example",
        role: "role_example",
      },
      lastUpdateTime: "lastUpdateTime_example",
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

Create a contact under the given organization. If the email address already exists, return the existing contact.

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
    creationTime: "creationTime_example",
    emailAddress: "emailAddress_example",
    id: "id_example",
    info: {
      companyLocation: "companyLocation_example",
      companyName: "companyName_example",
      enrichedContactInfo: ,
      lastModifiedBy: "lastModifiedBy_example",
      partner: "",
      phoneNumber: "phoneNumber_example",
      role: "role_example",
    },
    lastUpdateTime: "lastUpdateTime_example",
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
**200** | the Contact Object |  -  |
**400** | Bad request error description |  -  |
**500** | internal error description |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listContacts**
> Array<IdentityContact> listContacts()

List all contacts under the given organization. If contactIds parameter is provided, return only those specific contacts.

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
    // the keyword string to search contacts by name or email (uses ORM for better performance) (optional)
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
 **keyword** | [**string**] | the keyword string to search contacts by name or email (uses ORM for better performance) | (optional) defaults to undefined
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
**400** | Bad request error description |  -  |
**500** | internal error description |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **queryContacts**
> GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityContact queryContacts()

Query contacts with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.

### Example


```typescript
import { createConfiguration, ContactApi } from '';
import type { ContactApiQueryContactsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ContactApi(configuration);

const request: ContactApiQueryContactsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Number of items per page (default 20, max 1000) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // LISP-style filter expression (e.g., \'(= name \\ (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (e.g., \'creation_time:desc,name:asc\' or \'-creation_time,name\') (optional)
  s: "s_example",
};

const data = await apiInstance.queryContacts(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 20, max 1000) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., \&#39;(&#x3D; name \\ | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;) | (optional) defaults to undefined


### Return type

**GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityContact**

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
    creationTime: "creationTime_example",
    emailAddress: "emailAddress_example",
    id: "id_example",
    info: {
      companyLocation: "companyLocation_example",
      companyName: "companyName_example",
      enrichedContactInfo: ,
      lastModifiedBy: "lastModifiedBy_example",
      partner: "",
      phoneNumber: "phoneNumber_example",
      role: "role_example",
    },
    lastUpdateTime: "lastUpdateTime_example",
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
 **data** | **ServiceMarketplaceServiceApiUpdateContactTagsRequest**| Request Body |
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


