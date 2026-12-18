# .OfferApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**cancelOffer**](OfferApi.md#cancelOffer) | **POST** /org/{orgId}/offer/{offerId}/cancel | cancel offer
[**createOffer**](OfferApi.md#createOffer) | **POST** /org/{orgId}/offer | create offer
[**createOrUpdateDraftOffer**](OfferApi.md#createOrUpdateDraftOffer) | **POST** /org/{orgId}/draftOffer | create or update draft offer
[**deleteOffer**](OfferApi.md#deleteOffer) | **DELETE** /org/{orgId}/offer/{offerId} | delete offer
[**extendPrivateOfferExpiryDate**](OfferApi.md#extendPrivateOfferExpiryDate) | **POST** /org/{orgId}/offer/{offerId}/extendExpiryDate | extend offer expiry date
[**getOffer**](OfferApi.md#getOffer) | **GET** /org/{orgId}/offer/{offerId} | get offer
[**getOfferByExternalId**](OfferApi.md#getOfferByExternalId) | **GET** /org/{orgId}/offerExternalId/{offerExternalId} | get offer by external ID
[**getOfferEula**](OfferApi.md#getOfferEula) | **GET** /org/{orgId}/offer/{offerId}/eula | get offer EULA
[**getOfferPdf**](OfferApi.md#getOfferPdf) | **GET** /org/{orgId}/offer/{offerId}/pdf | get offer PDF
[**getOfferResellerEula**](OfferApi.md#getOfferResellerEula) | **GET** /org/{orgId}/offer/{offerId}/resellerEula | get offer reseller EULA
[**listOffers**](OfferApi.md#listOffers) | **GET** /org/{orgId}/offer | list offers
[**queryOffers**](OfferApi.md#queryOffers) | **GET** /org/{orgId}/offer/query | query offers
[**sendOfferNotifications**](OfferApi.md#sendOfferNotifications) | **POST** /org/{orgId}/offer/{offerId}/notifyContacts | notify offer contacts
[**syncOffer**](OfferApi.md#syncOffer) | **POST** /org/{orgId}/offer/{offerId}/sync | Sync Offer
[**updateOfferMetaInfo**](OfferApi.md#updateOfferMetaInfo) | **PATCH** /org/{orgId}/offer/{offerId}/metaInfo | update offer meta info
[**updateOfferPrice**](OfferApi.md#updateOfferPrice) | **PATCH** /org/{orgId}/offer/{offerId}/price | Update offer pricing (unified format)


# **cancelOffer**
> WorkloadOffer cancelOffer()

Only the offer with status = \"PENDING_ACCEPTANCE\", \"PENDING_CANCEL\", \"ACTIVE\" or \"USED\" is allowed to cancel.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiCancelOfferRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiCancelOfferRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
};

const data = await apiInstance.cancelOffer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined


### Return type

**WorkloadOffer**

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
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createOffer**
> WorkloadOffer createOffer(data)

Create a private offer under the given organization.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiCreateOfferRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiCreateOfferRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer to create
  data: {
    buyerID: "buyerID_example",
    channelType: "UNKNOWN",
    contactIds: [
      "contactIds_example",
    ],
    createdBy: "createdBy_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    endTime: new Date('1970-01-01T00:00:00.00Z'),
    expireTime: new Date('1970-01-01T00:00:00.00Z'),
    externalID: "externalID_example",
    externalStatus: "externalStatus_example",
    id: "id_example",
    info: {
      additionalEulaUrls: [
        "additionalEulaUrls_example",
      ],
      additionalResellerEulaUrls: [
        "additionalResellerEulaUrls_example",
      ],
      attachEulaType: ,
      autoRenew: true,
      awsAgreementDuration: "awsAgreementDuration_example",
      awsChannelPartner: ,
      awsCppoEventDetail: ,
      awsCppoOpportunity: ,
      awsMachineLearningContractDuration: 1,
      awsMarkupPercentage: 3.14,
      awsNetPaymentTerm: ,
      awsOfferSetId: "awsOfferSetId_example",
      awsRenewalTerm: ,
      awsResaleAuthorizationId: "awsResaleAuthorizationId_example",
      azureOriginalPlan: ,
      azurePlanSoftwareReservations: [
        {
          percentageSave: 3.14,
          term: 3.14,
          type: "month",
        },
      ],
      azurePrivateOffer: ,
      azureProductVariant: ,
      azureResaleEnabledOfferAuthorization: ,
      azureVmImageSkuIds: [
        "azureVmImageSkuIds_example",
      ],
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
      billingCycle: ,
      billingIntervalInMonths: 1,
      buyerAwsAccountIds: [
        "buyerAwsAccountIds_example",
      ],
      buyerAzureTenants: [
        {
          description: "description_example",
          id: "id_example",
        },
      ],
      buyerCountryCodes: [
        "buyerCountryCodes_example",
      ],
      commitAmount: 3.14,
      commitBillingIntervalInMonths: 1,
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
      currency: "currency_example",
      deliveryMethod: ,
      dimensions: [
        {
          category: "category_example",
          description: "description_example",
          includedBaseQuantities: [
            {
              isInfinite: true,
              quantity: 3.14,
              recurringUnit: "Monthly",
            },
          ],
          key: "key_example",
          name: "name_example",
          planId: "planId_example",
          planName: "planName_example",
          priceTiers: [
            {
              fromAmount: 3.14,
              price: {
                currencyCode: "currencyCode_example",
                nanos: 1,
                units: "units_example",
              },
              startingUsageAmount: "startingUsageAmount_example",
            },
          ],
          rate: 3.14,
          regionalRates: [
            {
              rate: 3.14,
              region: "region_example",
            },
          ],
          skuId: "skuId_example",
          types: [
            "types_example",
          ],
          usageCount: ,
          valueType: ,
        },
      ],
      discountGroupApplications: [
        {
          azurePlanExternalId: "azurePlanExternalId_example",
          discountPercentage: 3.14,
          filter: ,
          groupId: "groupId_example",
          matchedKeys: [
            "matchedKeys_example",
          ],
          overrides: {
            "key": 3.14,
          },
        },
      ],
      discountPercentage: 3.14,
      docusignEnvelopeIds: {
        "key": "key_example",
      },
      eulaMergeOrder: [
        1,
      ],
      eulaType: "",
      eulaUrl: "eulaUrl_example",
      gcpCotermAlignment: ,
      gcpCustomerInfo: ,
      gcpDuration: 1,
      gcpFeatures: [
        {
          featureDescription: "featureDescription_example",
          featureName: "featureName_example",
          featureTitle: "featureTitle_example",
          featureValue: "featureValue_example",
        },
      ],
      gcpMaxRenewalTimes: 1,
      gcpMetrics: [
        {
          description: "description_example",
          displayName: "displayName_example",
          displayUnit: "displayUnit_example",
          displayUnitDescription: "displayUnitDescription_example",
          id: "id_example",
          metricKind: "metricKind_example",
          name: "name_example",
          priceTiers: [
            {
              fromAmount: 3.14,
              price: {
                currencyCode: "currencyCode_example",
                nanos: 1,
                units: "units_example",
              },
              startingUsageAmount: "startingUsageAmount_example",
            },
          ],
          reportingUnit: "reportingUnit_example",
          skuId: "skuId_example",
          unit: "unit_example",
          valueType: ,
        },
      ],
      gcpOfferDataSource: ,
      gcpOfferDealType: ,
      gcpOfferEndTimeExclusive: new Date('1970-01-01T00:00:00.00Z'),
      gcpPaymentRecurrence: ,
      gcpPaymentSchedule: ,
      gcpPlans: [
        {
          featureValues: [
            {
              featureDescription: "featureDescription_example",
              featureName: "featureName_example",
              featureTitle: "featureTitle_example",
              featureValue: "featureValue_example",
            },
          ],
          name: "name_example",
          priceInfo: {
            description: "description_example",
            priceModel: "FREE",
            subscriptionPlans: [
              {
                period: "period_example",
                price: {
                  currencyCode: "currencyCode_example",
                  nanos: 1,
                  units: "units_example",
                },
              },
            ],
            usageFees: [
              {
                displayQuantity: 1,
                metricId: "metricId_example",
                priceTiers: [
                  {
                    fromAmount: 3.14,
                    price: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    startingUsageAmount: "startingUsageAmount_example",
                  },
                ],
                skuId: "skuId_example",
              },
            ],
          },
          purchaseMode: "PURCHASE_MODE_PRIVATE",
          title: "title_example",
        },
      ],
      gcpPrivateOffer: ,
      gcpProviderInfo: ,
      gcpProviderInternalNote: "gcpProviderInternalNote_example",
      gcpProviderPublicNote: "gcpProviderPublicNote_example",
      gcpResellerPrivateOfferPlan: {
        acceptanceDeadlineTime: new Date('1970-01-01T00:00:00.00Z'),
        agreement: "agreement_example",
        agreementDocuments: {
          isvToCustomerAgreementDocument: {
            description: "description_example",
            documentBody: "documentBody_example",
            documentType: "documentType_example",
            externalGoogleLink: ,
            name: "name_example",
            unstructuredDocument: {
              content: "content_example",
            },
            updateTime: new Date('1970-01-01T00:00:00.00Z'),
          },
          isvToResellerAgreementDocument: {
            description: "description_example",
            documentBody: "documentBody_example",
            documentType: "documentType_example",
            externalGoogleLink: ,
            name: "name_example",
            unstructuredDocument: {
              content: "content_example",
            },
            updateTime: new Date('1970-01-01T00:00:00.00Z'),
          },
        },
        amendmentContext: {},
        displayName: "displayName_example",
        durationConfig: {
          endTime: new Date('1970-01-01T00:00:00.00Z'),
          startTime: new Date('1970-01-01T00:00:00.00Z'),
        },
        features: [
          {
            featureDescription: "featureDescription_example",
            featureName: "featureName_example",
            featureTitle: "featureTitle_example",
            featureValue: "featureValue_example",
          },
        ],
        installmentTimelineTemplate: {
          installmentTemplates: [
            {
              priceModelTemplate: {
                baseOffer: "baseOffer_example",
                commitment: {
                  commitmentAmountPerPeriodTemplate: {
                    currencyCode: "currencyCode_example",
                    decimalAmountConstraint: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                  },
                  discountTemplate: {
                    discountEconomics: "discountEconomics_example",
                    discountPercentage: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                    discountedPrice: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    hideDiscountPercentage: true,
                  },
                  period: {
                    count: 1,
                    unit: "MONTHLY_PERIOD",
                  },
                },
                consumption: "overage",
                fixedPrice: {
                  discountTemplate: {
                    discountEconomics: "discountEconomics_example",
                    discountPercentage: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                    discountedPrice: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    hideDiscountPercentage: true,
                  },
                  period: {
                    count: 1,
                    unit: "MONTHLY_PERIOD",
                  },
                },
                overage: {
                  discountTemplate: {
                    discountEconomics: "discountEconomics_example",
                    discountPercentage: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                    discountedPrice: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    hideDiscountPercentage: true,
                  },
                  skuDiscountTemplates: [
                    {},
                  ],
                  skuRepresentation: {
                    skuGroupList: {},
                    skuList: {
                      skus: [
                        "skus_example",
                      ],
                    },
                    skus: "skus_example",
                  },
                },
                payg: {
                  discountTemplate: {
                    discountEconomics: "discountEconomics_example",
                    discountPercentage: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                    discountedPrice: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    hideDiscountPercentage: true,
                  },
                  period: {
                    count: 1,
                    unit: "MONTHLY_PERIOD",
                  },
                  skuDiscountTemplates: [
                    {},
                  ],
                  skuRepresentation: {
                    skuGroupList: {},
                    skuList: {
                      skus: [
                        "skus_example",
                      ],
                    },
                    skus: "skus_example",
                  },
                },
                subscription: "fixedPrice",
              },
              startTime: new Date('1970-01-01T00:00:00.00Z'),
            },
          ],
        },
        isvInfo: {
          contactEmail: "contactEmail_example",
          contactName: "contactName_example",
          partnerAdvantageAccountLegalName: "partnerAdvantageAccountLegalName_example",
          partnerAdvantageId: "partnerAdvantageId_example",
        },
        margin: {
          marginPercentage: {
            value: "value_example",
          },
        },
        metaInfo: {
          gcpOrganizationId: "gcpOrganizationId_example",
          gcpProjectNumber: "gcpProjectNumber_example",
        },
        name: "name_example",
        offerTemplatePolicies: {
          allowAutoRenewal: true,
          allowScheduledStartDate: true,
          maxRenewalTimes: "maxRenewalTimes_example",
          offerDealType: "OFFER_DEAL_TYPE_UNSPECIFIED",
          proration: "PRORATION_UNSPECIFIED",
        },
        offerTermTemplate: {
          enableScheduledStartTimes: true,
          endTime: new Date('1970-01-01T00:00:00.00Z'),
          paymentRecurrence: "paymentRecurrence_example",
          startPolicy: "",
          startTime: new Date('1970-01-01T00:00:00.00Z'),
          termDuration: {
            count: 1,
            unit: "MONTHLY_PERIOD",
          },
          termDurationConstraint: {
            defaultDuration: {
              count: 1,
              unit: "MONTHLY_PERIOD",
            },
          },
        },
        paymentSchedule: "",
        priceModelTemplate: ,
        productInfo: {
          flavorExternalName: "flavorExternalName_example",
          productExternalName: "productExternalName_example",
          providerId: "providerId_example",
          serviceLevel: "serviceLevel_example",
          serviceName: "serviceName_example",
        },
        replacementMetadata: {
          cotermAlignment: "cotermAlignment_example",
          replacedResellerPrivateOfferPlan: "replacedResellerPrivateOfferPlan_example",
        },
        resellOfferTemplate: "resellOfferTemplate_example",
        resellerInfo: {
          billingAccountId: "billingAccountId_example",
          billingAccountNickname: "billingAccountNickname_example",
          billingAccountOrgDisplayName: "billingAccountOrgDisplayName_example",
          billingAccountType: "billingAccountType_example",
          notesToReseller: "notesToReseller_example",
          partnerAccountName: "partnerAccountName_example",
          resellOfferTemplateId: "resellOfferTemplateId_example",
          resellerContactEmail: "resellerContactEmail_example",
          resellerContactName: "resellerContactName_example",
          resellerPrivateOfferPlanId: "resellerPrivateOfferPlanId_example",
          resellerPrivateOfferPlanScope: "resellerPrivateOfferPlanScope_example",
          subBillingAccount: "subBillingAccount_example",
        },
        reusePolicy: "",
        startPolicy: "",
        state: {
          cancellationReason: {},
          comment: "comment_example",
          rejectionReason: {},
          stateType: "",
        },
        stateTransitions: [
          {
            newState: {
              stateType: "",
            },
            transitionTime: new Date('1970-01-01T00:00:00.00Z'),
          },
        ],
        updateTime: new Date('1970-01-01T00:00:00.00Z'),
      },
      gcpSkuDiscounts: [
        {
          discount: 3.14,
          metricId: "metricId_example",
          skuId: "skuId_example",
        },
      ],
      gcpSowAgreementDocument: ,
      gcpUsagePlanPriceModel: ,
      gracePeriodInDays: 1,
      isMeteringOverageCommit: true,
      netTermsInDays: 1,
      oracleOffer: ,
      paymentInstallments: [
        {
          amount: 3.14,
          chargeOn: new Date('1970-01-01T00:00:00.00Z'),
          chargeOnStr: "chargeOnStr_example",
          credit: 3.14,
          discountGroupApplications: [
            {
              azurePlanExternalId: "azurePlanExternalId_example",
              discountPercentage: 3.14,
              filter: ,
              groupId: "groupId_example",
              matchedKeys: [
                "matchedKeys_example",
              ],
              overrides: {
                "key": 3.14,
              },
            },
          ],
          discountPercentage: 3.14,
          invoiceOnAcceptance: true,
          originalAmount: 3.14,
          previousCreditBalancePolicy: ,
          skuDiscounts: [
            {
              discount: 3.14,
              metricId: "metricId_example",
              skuId: "skuId_example",
            },
          ],
        },
      ],
      paymentSchedule: ,
      pdfURL: "pdfURL_example",
      privateOfferUrl: "privateOfferUrl_example",
      proratedBilling: true,
      refundCancellationPolicy: "refundCancellationPolicy_example",
      resellerAttachEulaType: ,
      resellerEulaType: ,
      resellerEulaUrl: "resellerEulaUrl_example",
      sellerNotes: "sellerNotes_example",
      snowflakeOffer: ,
      startTime: new Date('1970-01-01T00:00:00.00Z'),
      taxIds: [
        "taxIds_example",
      ],
      trialConfig: ,
      usageBillingIntervalInMonths: 1,
      visibility: "PRIVATE",
    },
    lastUpdateTime: new Date('1970-01-01T00:00:00.00Z'),
    lastUpdatedBy: "lastUpdatedBy_example",
    metaInfo: {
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
    name: "name_example",
    offerType: "UNKNOWN",
    organizationID: "organizationID_example",
    partner: "",
    partnerID: "partnerID_example",
    pricingType: "UNKNOWN",
    productID: "productID_example",
    productType: "UNKNOWN",
    service: "DEFAULT",
    status: "",
    subStatus: "",
  },
    // Response format: \'id\' or \'full\' (default: full). \'id\' returns an object holding only the created offer\'s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product. (optional)
  view: "id",
};

const data = await apiInstance.createOffer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadOffer**| Offer to create |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **view** | [**&#39;id&#39; | &#39;full&#39;**]**Array<&#39;id&#39; &#124; &#39;full&#39;>** | Response format: \&#39;id\&#39; or \&#39;full\&#39; (default: full). \&#39;id\&#39; returns an object holding only the created offer\&#39;s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product. | (optional) defaults to undefined


### Return type

**WorkloadOffer**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | The saved offer. With view&#x3D;id, only the id field is populated. |  -  |
**400** | Bad request error |  -  |
**405** | Method not allowed |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **createOrUpdateDraftOffer**
> WorkloadOffer createOrUpdateDraftOffer(data)

Create a new draft offer or update the existing draft offer. When updating draft offer, the offer.ID is required.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiCreateOrUpdateDraftOfferRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiCreateOrUpdateDraftOfferRequest = {
    // Organization ID
  orgId: "orgId_example",
    // the draft offer to create
  data: {
    buyerID: "buyerID_example",
    channelType: "UNKNOWN",
    contactIds: [
      "contactIds_example",
    ],
    createdBy: "createdBy_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    endTime: new Date('1970-01-01T00:00:00.00Z'),
    expireTime: new Date('1970-01-01T00:00:00.00Z'),
    externalID: "externalID_example",
    externalStatus: "externalStatus_example",
    id: "id_example",
    info: {
      additionalEulaUrls: [
        "additionalEulaUrls_example",
      ],
      additionalResellerEulaUrls: [
        "additionalResellerEulaUrls_example",
      ],
      attachEulaType: ,
      autoRenew: true,
      awsAgreementDuration: "awsAgreementDuration_example",
      awsChannelPartner: ,
      awsCppoEventDetail: ,
      awsCppoOpportunity: ,
      awsMachineLearningContractDuration: 1,
      awsMarkupPercentage: 3.14,
      awsNetPaymentTerm: ,
      awsOfferSetId: "awsOfferSetId_example",
      awsRenewalTerm: ,
      awsResaleAuthorizationId: "awsResaleAuthorizationId_example",
      azureOriginalPlan: ,
      azurePlanSoftwareReservations: [
        {
          percentageSave: 3.14,
          term: 3.14,
          type: "month",
        },
      ],
      azurePrivateOffer: ,
      azureProductVariant: ,
      azureResaleEnabledOfferAuthorization: ,
      azureVmImageSkuIds: [
        "azureVmImageSkuIds_example",
      ],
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
      billingCycle: ,
      billingIntervalInMonths: 1,
      buyerAwsAccountIds: [
        "buyerAwsAccountIds_example",
      ],
      buyerAzureTenants: [
        {
          description: "description_example",
          id: "id_example",
        },
      ],
      buyerCountryCodes: [
        "buyerCountryCodes_example",
      ],
      commitAmount: 3.14,
      commitBillingIntervalInMonths: 1,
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
      currency: "currency_example",
      deliveryMethod: ,
      dimensions: [
        {
          category: "category_example",
          description: "description_example",
          includedBaseQuantities: [
            {
              isInfinite: true,
              quantity: 3.14,
              recurringUnit: "Monthly",
            },
          ],
          key: "key_example",
          name: "name_example",
          planId: "planId_example",
          planName: "planName_example",
          priceTiers: [
            {
              fromAmount: 3.14,
              price: {
                currencyCode: "currencyCode_example",
                nanos: 1,
                units: "units_example",
              },
              startingUsageAmount: "startingUsageAmount_example",
            },
          ],
          rate: 3.14,
          regionalRates: [
            {
              rate: 3.14,
              region: "region_example",
            },
          ],
          skuId: "skuId_example",
          types: [
            "types_example",
          ],
          usageCount: ,
          valueType: ,
        },
      ],
      discountGroupApplications: [
        {
          azurePlanExternalId: "azurePlanExternalId_example",
          discountPercentage: 3.14,
          filter: ,
          groupId: "groupId_example",
          matchedKeys: [
            "matchedKeys_example",
          ],
          overrides: {
            "key": 3.14,
          },
        },
      ],
      discountPercentage: 3.14,
      docusignEnvelopeIds: {
        "key": "key_example",
      },
      eulaMergeOrder: [
        1,
      ],
      eulaType: "",
      eulaUrl: "eulaUrl_example",
      gcpCotermAlignment: ,
      gcpCustomerInfo: ,
      gcpDuration: 1,
      gcpFeatures: [
        {
          featureDescription: "featureDescription_example",
          featureName: "featureName_example",
          featureTitle: "featureTitle_example",
          featureValue: "featureValue_example",
        },
      ],
      gcpMaxRenewalTimes: 1,
      gcpMetrics: [
        {
          description: "description_example",
          displayName: "displayName_example",
          displayUnit: "displayUnit_example",
          displayUnitDescription: "displayUnitDescription_example",
          id: "id_example",
          metricKind: "metricKind_example",
          name: "name_example",
          priceTiers: [
            {
              fromAmount: 3.14,
              price: {
                currencyCode: "currencyCode_example",
                nanos: 1,
                units: "units_example",
              },
              startingUsageAmount: "startingUsageAmount_example",
            },
          ],
          reportingUnit: "reportingUnit_example",
          skuId: "skuId_example",
          unit: "unit_example",
          valueType: ,
        },
      ],
      gcpOfferDataSource: ,
      gcpOfferDealType: ,
      gcpOfferEndTimeExclusive: new Date('1970-01-01T00:00:00.00Z'),
      gcpPaymentRecurrence: ,
      gcpPaymentSchedule: ,
      gcpPlans: [
        {
          featureValues: [
            {
              featureDescription: "featureDescription_example",
              featureName: "featureName_example",
              featureTitle: "featureTitle_example",
              featureValue: "featureValue_example",
            },
          ],
          name: "name_example",
          priceInfo: {
            description: "description_example",
            priceModel: "FREE",
            subscriptionPlans: [
              {
                period: "period_example",
                price: {
                  currencyCode: "currencyCode_example",
                  nanos: 1,
                  units: "units_example",
                },
              },
            ],
            usageFees: [
              {
                displayQuantity: 1,
                metricId: "metricId_example",
                priceTiers: [
                  {
                    fromAmount: 3.14,
                    price: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    startingUsageAmount: "startingUsageAmount_example",
                  },
                ],
                skuId: "skuId_example",
              },
            ],
          },
          purchaseMode: "PURCHASE_MODE_PRIVATE",
          title: "title_example",
        },
      ],
      gcpPrivateOffer: ,
      gcpProviderInfo: ,
      gcpProviderInternalNote: "gcpProviderInternalNote_example",
      gcpProviderPublicNote: "gcpProviderPublicNote_example",
      gcpResellerPrivateOfferPlan: {
        acceptanceDeadlineTime: new Date('1970-01-01T00:00:00.00Z'),
        agreement: "agreement_example",
        agreementDocuments: {
          isvToCustomerAgreementDocument: {
            description: "description_example",
            documentBody: "documentBody_example",
            documentType: "documentType_example",
            externalGoogleLink: ,
            name: "name_example",
            unstructuredDocument: {
              content: "content_example",
            },
            updateTime: new Date('1970-01-01T00:00:00.00Z'),
          },
          isvToResellerAgreementDocument: {
            description: "description_example",
            documentBody: "documentBody_example",
            documentType: "documentType_example",
            externalGoogleLink: ,
            name: "name_example",
            unstructuredDocument: {
              content: "content_example",
            },
            updateTime: new Date('1970-01-01T00:00:00.00Z'),
          },
        },
        amendmentContext: {},
        displayName: "displayName_example",
        durationConfig: {
          endTime: new Date('1970-01-01T00:00:00.00Z'),
          startTime: new Date('1970-01-01T00:00:00.00Z'),
        },
        features: [
          {
            featureDescription: "featureDescription_example",
            featureName: "featureName_example",
            featureTitle: "featureTitle_example",
            featureValue: "featureValue_example",
          },
        ],
        installmentTimelineTemplate: {
          installmentTemplates: [
            {
              priceModelTemplate: {
                baseOffer: "baseOffer_example",
                commitment: {
                  commitmentAmountPerPeriodTemplate: {
                    currencyCode: "currencyCode_example",
                    decimalAmountConstraint: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                  },
                  discountTemplate: {
                    discountEconomics: "discountEconomics_example",
                    discountPercentage: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                    discountedPrice: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    hideDiscountPercentage: true,
                  },
                  period: {
                    count: 1,
                    unit: "MONTHLY_PERIOD",
                  },
                },
                consumption: "overage",
                fixedPrice: {
                  discountTemplate: {
                    discountEconomics: "discountEconomics_example",
                    discountPercentage: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                    discountedPrice: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    hideDiscountPercentage: true,
                  },
                  period: {
                    count: 1,
                    unit: "MONTHLY_PERIOD",
                  },
                },
                overage: {
                  discountTemplate: {
                    discountEconomics: "discountEconomics_example",
                    discountPercentage: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                    discountedPrice: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    hideDiscountPercentage: true,
                  },
                  skuDiscountTemplates: [
                    {},
                  ],
                  skuRepresentation: {
                    skuGroupList: {},
                    skuList: {
                      skus: [
                        "skus_example",
                      ],
                    },
                    skus: "skus_example",
                  },
                },
                payg: {
                  discountTemplate: {
                    discountEconomics: "discountEconomics_example",
                    discountPercentage: {
                      defaultAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      maxAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                      minAmount: {
                        nanos: 1,
                        units: "units_example",
                      },
                    },
                    discountedPrice: {
                      currencyCode: "currencyCode_example",
                      nanos: 1,
                      units: "units_example",
                    },
                    hideDiscountPercentage: true,
                  },
                  period: {
                    count: 1,
                    unit: "MONTHLY_PERIOD",
                  },
                  skuDiscountTemplates: [
                    {},
                  ],
                  skuRepresentation: {
                    skuGroupList: {},
                    skuList: {
                      skus: [
                        "skus_example",
                      ],
                    },
                    skus: "skus_example",
                  },
                },
                subscription: "fixedPrice",
              },
              startTime: new Date('1970-01-01T00:00:00.00Z'),
            },
          ],
        },
        isvInfo: {
          contactEmail: "contactEmail_example",
          contactName: "contactName_example",
          partnerAdvantageAccountLegalName: "partnerAdvantageAccountLegalName_example",
          partnerAdvantageId: "partnerAdvantageId_example",
        },
        margin: {
          marginPercentage: {
            value: "value_example",
          },
        },
        metaInfo: {
          gcpOrganizationId: "gcpOrganizationId_example",
          gcpProjectNumber: "gcpProjectNumber_example",
        },
        name: "name_example",
        offerTemplatePolicies: {
          allowAutoRenewal: true,
          allowScheduledStartDate: true,
          maxRenewalTimes: "maxRenewalTimes_example",
          offerDealType: "OFFER_DEAL_TYPE_UNSPECIFIED",
          proration: "PRORATION_UNSPECIFIED",
        },
        offerTermTemplate: {
          enableScheduledStartTimes: true,
          endTime: new Date('1970-01-01T00:00:00.00Z'),
          paymentRecurrence: "paymentRecurrence_example",
          startPolicy: "",
          startTime: new Date('1970-01-01T00:00:00.00Z'),
          termDuration: {
            count: 1,
            unit: "MONTHLY_PERIOD",
          },
          termDurationConstraint: {
            defaultDuration: {
              count: 1,
              unit: "MONTHLY_PERIOD",
            },
          },
        },
        paymentSchedule: "",
        priceModelTemplate: ,
        productInfo: {
          flavorExternalName: "flavorExternalName_example",
          productExternalName: "productExternalName_example",
          providerId: "providerId_example",
          serviceLevel: "serviceLevel_example",
          serviceName: "serviceName_example",
        },
        replacementMetadata: {
          cotermAlignment: "cotermAlignment_example",
          replacedResellerPrivateOfferPlan: "replacedResellerPrivateOfferPlan_example",
        },
        resellOfferTemplate: "resellOfferTemplate_example",
        resellerInfo: {
          billingAccountId: "billingAccountId_example",
          billingAccountNickname: "billingAccountNickname_example",
          billingAccountOrgDisplayName: "billingAccountOrgDisplayName_example",
          billingAccountType: "billingAccountType_example",
          notesToReseller: "notesToReseller_example",
          partnerAccountName: "partnerAccountName_example",
          resellOfferTemplateId: "resellOfferTemplateId_example",
          resellerContactEmail: "resellerContactEmail_example",
          resellerContactName: "resellerContactName_example",
          resellerPrivateOfferPlanId: "resellerPrivateOfferPlanId_example",
          resellerPrivateOfferPlanScope: "resellerPrivateOfferPlanScope_example",
          subBillingAccount: "subBillingAccount_example",
        },
        reusePolicy: "",
        startPolicy: "",
        state: {
          cancellationReason: {},
          comment: "comment_example",
          rejectionReason: {},
          stateType: "",
        },
        stateTransitions: [
          {
            newState: {
              stateType: "",
            },
            transitionTime: new Date('1970-01-01T00:00:00.00Z'),
          },
        ],
        updateTime: new Date('1970-01-01T00:00:00.00Z'),
      },
      gcpSkuDiscounts: [
        {
          discount: 3.14,
          metricId: "metricId_example",
          skuId: "skuId_example",
        },
      ],
      gcpSowAgreementDocument: ,
      gcpUsagePlanPriceModel: ,
      gracePeriodInDays: 1,
      isMeteringOverageCommit: true,
      netTermsInDays: 1,
      oracleOffer: ,
      paymentInstallments: [
        {
          amount: 3.14,
          chargeOn: new Date('1970-01-01T00:00:00.00Z'),
          chargeOnStr: "chargeOnStr_example",
          credit: 3.14,
          discountGroupApplications: [
            {
              azurePlanExternalId: "azurePlanExternalId_example",
              discountPercentage: 3.14,
              filter: ,
              groupId: "groupId_example",
              matchedKeys: [
                "matchedKeys_example",
              ],
              overrides: {
                "key": 3.14,
              },
            },
          ],
          discountPercentage: 3.14,
          invoiceOnAcceptance: true,
          originalAmount: 3.14,
          previousCreditBalancePolicy: ,
          skuDiscounts: [
            {
              discount: 3.14,
              metricId: "metricId_example",
              skuId: "skuId_example",
            },
          ],
        },
      ],
      paymentSchedule: ,
      pdfURL: "pdfURL_example",
      privateOfferUrl: "privateOfferUrl_example",
      proratedBilling: true,
      refundCancellationPolicy: "refundCancellationPolicy_example",
      resellerAttachEulaType: ,
      resellerEulaType: ,
      resellerEulaUrl: "resellerEulaUrl_example",
      sellerNotes: "sellerNotes_example",
      snowflakeOffer: ,
      startTime: new Date('1970-01-01T00:00:00.00Z'),
      taxIds: [
        "taxIds_example",
      ],
      trialConfig: ,
      usageBillingIntervalInMonths: 1,
      visibility: "PRIVATE",
    },
    lastUpdateTime: new Date('1970-01-01T00:00:00.00Z'),
    lastUpdatedBy: "lastUpdatedBy_example",
    metaInfo: {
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
    name: "name_example",
    offerType: "UNKNOWN",
    organizationID: "organizationID_example",
    partner: "",
    partnerID: "partnerID_example",
    pricingType: "UNKNOWN",
    productID: "productID_example",
    productType: "UNKNOWN",
    service: "DEFAULT",
    status: "",
    subStatus: "",
  },
    // How to merge offer.ContactIds with the existing offer\'s contacts. REPLACE (default): the submitted list is the source of truth — contacts not in the body are dropped. UNION: merge the submitted contacts with what is already on the offer. Use UNION for partial updates that should not clobber contacts the user added separately. (optional)
  contacts: "REPLACE",
    // Response format: \'id\' or \'full\' (default: full). \'id\' returns an object holding only the saved draft offer\'s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product. (optional)
  view: "id",
};

const data = await apiInstance.createOrUpdateDraftOffer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadOffer**| the draft offer to create |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **contacts** | [**&#39;REPLACE&#39; | &#39;UNION&#39;**]**Array<&#39;REPLACE&#39; &#124; &#39;UNION&#39;>** | How to merge offer.ContactIds with the existing offer\&#39;s contacts. REPLACE (default): the submitted list is the source of truth — contacts not in the body are dropped. UNION: merge the submitted contacts with what is already on the offer. Use UNION for partial updates that should not clobber contacts the user added separately. | (optional) defaults to undefined
 **view** | [**&#39;id&#39; | &#39;full&#39;**]**Array<&#39;id&#39; &#124; &#39;full&#39;>** | Response format: \&#39;id\&#39; or \&#39;full\&#39; (default: full). \&#39;id\&#39; returns an object holding only the saved draft offer\&#39;s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product. | (optional) defaults to undefined


### Return type

**WorkloadOffer**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | The saved draft offer. With view&#x3D;id, only the id field is populated. |  -  |
**400** | Bad request error |  -  |
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **deleteOffer**
> string deleteOffer()

The offer is soft deleted (marked as DELETED status) in Suger service. Only the offer with status = \"DRAFT\", \"CREATE_FAILED\", \"EXPIRED\" or \"CANCELLED\" is allowed to be deleted.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiDeleteOfferRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiDeleteOfferRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
};

const data = await apiInstance.deleteOffer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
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
**200** | Empty string if deletion is successful |  -  |
**400** | Bad request error |  -  |
**404** | Not found error |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **extendPrivateOfferExpiryDate**
> WorkloadOffer extendPrivateOfferExpiryDate()

Only the offer with status = \"PENDING_ACCEPTANCE\", \"EXPIRED\", \"ACCEPTED\" or \"UPDATE_FAILED\" is allowed to extend expiry date.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiExtendPrivateOfferExpiryDateRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiExtendPrivateOfferExpiryDateRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
    // new expiry date in YYYY-MM-DD format
  newExpiryDate: "newExpiryDate_example",
};

const data = await apiInstance.extendPrivateOfferExpiryDate(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined
 **newExpiryDate** | [**string**] | new expiry date in YYYY-MM-DD format | defaults to undefined


### Return type

**WorkloadOffer**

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
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getOffer**
> WorkloadOffer getOffer()

Get the offer by the given offer ID.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiGetOfferRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiGetOfferRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
};

const data = await apiInstance.getOffer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined


### Return type

**WorkloadOffer**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | the Offer Object |  -  |
**400** | Bad request error |  -  |
**404** | Not found |  -  |
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getOfferByExternalId**
> WorkloadOffer getOfferByExternalId()

Get the offer by the given offer external ID.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiGetOfferByExternalIdRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiGetOfferByExternalIdRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer External ID
  offerExternalId: "offerExternalId_example",
};

const data = await apiInstance.getOfferByExternalId(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerExternalId** | [**string**] | Offer External ID | defaults to undefined


### Return type

**WorkloadOffer**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | the Offer Object |  -  |
**400** | Bad request error |  -  |
**404** | Not found |  -  |
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getOfferEula**
> string getOfferEula()

Get the EULA file of the given offer ID.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiGetOfferEulaRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiGetOfferEulaRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
    // response format in JSON or string (optional)
  format: "format_example",
};

const data = await apiInstance.getOfferEula(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined
 **format** | [**string**] | response format in JSON or string | (optional) defaults to undefined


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
**200** | AWS S3 signed URL with 30 minutes expiry time |  -  |
**400** | Bad request error |  -  |
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getOfferPdf**
> string getOfferPdf()

Render the offer\'s current terms (parties, dates, pricing, payment terms, marketplace details) as a shareable PDF and return a download link. The EULA is not included. Available for every offer type and status, so a draft or pending offer can be reviewed by someone without a marketplace account. An unchanged offer\'s PDF is reused for up to 5 minutes.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiGetOfferPdfRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiGetOfferPdfRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
    // response format in JSON or string (optional)
  format: "format_example",
};

const data = await apiInstance.getOfferPdf(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined
 **format** | [**string**] | response format in JSON or string | (optional) defaults to undefined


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
**200** | AWS S3 signed URL with 1 hour expiry time |  -  |
**400** | Bad request error |  -  |
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getOfferResellerEula**
> string getOfferResellerEula()

Get the Reseller EULA file of the given offer ID. Answers a JSON object {\"resellerEulaUrl\": \"...\"} when format=JSON, and a bare URL string otherwise.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiGetOfferResellerEulaRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiGetOfferResellerEulaRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
    // response format in JSON or string (optional)
  format: "format_example",
};

const data = await apiInstance.getOfferResellerEula(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined
 **format** | [**string**] | response format in JSON or string | (optional) defaults to undefined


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
**200** | AWS S3 signed URL with 30 minutes expiry time |  -  |
**400** | Bad request error |  -  |
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listOffers**
> Array<WorkloadOffer> listOffers()

List offers under the given organization with pagination and optional filter. NOTE: limit defaults to 1000 — always pass one. Use QueryOffers when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiListOffersRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiListOffersRequest = {
    // Organization ID
  orgId: "orgId_example",
    // filter by offer status (optional)
  status: "status_example",
    // filter by partner (optional)
  partner: "partner_example",
    // filter by offerType (optional)
  offerType: "offerType_example",
    // filter by productId (optional)
  productId: "productId_example",
    // filter by buyerId (optional)
  buyerId: "buyerId_example",
    // filter by hubspot Deal ID (optional)
  hubspotDealId: "hubspotDealId_example",
    // filter by salesforce Opportunity ID (optional)
  salesforceOpportunityId: "salesforceOpportunityId_example",
    // filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces) (optional)
  dynamics365OpportunityId: "dynamics365OpportunityId_example",
    // filter by contactId (optional)
  contactId: "contactId_example",
    // filter by channelType (DIRECT, RESALE) (optional)
  channelType: "channelType_example",
    // filter by pricingType (CONTRACT, CUD, FIXED_FEE, etc.) (optional)
  pricingType: "pricingType_example",
    // filter by productType (AMI, SAAS, CONTAINER, etc.) (optional)
  productType: "productType_example",
    // List pagination size, default 1000, max value is 1000 (optional)
  limit: 1,
    // List pagination offset, default 0 (optional)
  offset: 1,
};

const data = await apiInstance.listOffers(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **status** | [**string**] | filter by offer status | (optional) defaults to undefined
 **partner** | [**string**] | filter by partner | (optional) defaults to undefined
 **offerType** | [**string**] | filter by offerType | (optional) defaults to undefined
 **productId** | [**string**] | filter by productId | (optional) defaults to undefined
 **buyerId** | [**string**] | filter by buyerId | (optional) defaults to undefined
 **hubspotDealId** | [**string**] | filter by hubspot Deal ID | (optional) defaults to undefined
 **salesforceOpportunityId** | [**string**] | filter by salesforce Opportunity ID | (optional) defaults to undefined
 **dynamics365OpportunityId** | [**string**] | filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces) | (optional) defaults to undefined
 **contactId** | [**string**] | filter by contactId | (optional) defaults to undefined
 **channelType** | [**string**] | filter by channelType (DIRECT, RESALE) | (optional) defaults to undefined
 **pricingType** | [**string**] | filter by pricingType (CONTRACT, CUD, FIXED_FEE, etc.) | (optional) defaults to undefined
 **productType** | [**string**] | filter by productType (AMI, SAAS, CONTAINER, etc.) | (optional) defaults to undefined
 **limit** | [**number**] | List pagination size, default 1000, max value is 1000 | (optional) defaults to undefined
 **offset** | [**number**] | List pagination offset, default 0 | (optional) defaults to undefined


### Return type

**Array<WorkloadOffer>**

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
**405** | Method not allowed |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **queryOffers**
> CrudListBaseResponseOrmWorkloadOffer queryOffers()

Query offers with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiQueryOffersRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiQueryOffersRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Number of items per page (default 10, max 1000) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // Comma-separated fields to return (e.g., \'id,name,status\'). Dot notation supported for JSONB paths (e.g., \'info.awsResaleAuthorizationId\'). (optional)
  fields: "fields_example",
    // LISP-style filter expression (e.g., \'(= status \\ (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (e.g., \'creation_time:desc,name:asc\' or \'-creation_time,name\') (optional)
  s: "s_example",
    // Free-text substring search (case-insensitive, max 256 chars) over name, buyer name, product name, external_id, product_id, buyer_id, partner, service, offer_type, status, sub_status, currency, commit amount, expiry date, CRM opportunity/deal IDs, billing accounts, and AWS/Azure/GCP account IDs. Comma-separated terms are AND-combined (max 8 terms; more returns 400). Combines with q filters and s sort. (optional)
  search: "search_example",
};

const data = await apiInstance.queryOffers(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 10, max 1000) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **fields** | [**string**] | Comma-separated fields to return (e.g., \&#39;id,name,status\&#39;). Dot notation supported for JSONB paths (e.g., \&#39;info.awsResaleAuthorizationId\&#39;). | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., \&#39;(&#x3D; status \\ | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;) | (optional) defaults to undefined
 **search** | [**string**] | Free-text substring search (case-insensitive, max 256 chars) over name, buyer name, product name, external_id, product_id, buyer_id, partner, service, offer_type, status, sub_status, currency, commit amount, expiry date, CRM opportunity/deal IDs, billing accounts, and AWS/Azure/GCP account IDs. Comma-separated terms are AND-combined (max 8 terms; more returns 400). Combines with q filters and s sort. | (optional) defaults to undefined


### Return type

**CrudListBaseResponseOrmWorkloadOffer**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Paginated list of offers |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **sendOfferNotifications**
> string sendOfferNotifications()

Send offer notifications to the given contact ids. If contactIDs is empty, send notifications to all contacts of the offer.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiSendOfferNotificationsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiSendOfferNotificationsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
    // List of Contact IDs, if emoty or nil, send notifications to all contacts of the offer (optional)
  contactIDs: [
    "contactIDs_example",
  ],
};

const data = await apiInstance.sendOfferNotifications(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **contactIDs** | **Array<string>**| List of Contact IDs, if emoty or nil, send notifications to all contacts of the offer |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined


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
**200** | empty string if success |  -  |
**400** | Bad request error |  -  |
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **syncOffer**
> string syncOffer()

Sync the given offer from its partner. Such as AWS marketplace, Azure marketplace or GCP marketplace.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiSyncOfferRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiSyncOfferRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
};

const data = await apiInstance.syncOffer(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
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
**200** | Empty string if sync is successfully triggered |  -  |
**400** | Bad request error |  -  |
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateOfferMetaInfo**
> WorkloadMetaInfo updateOfferMetaInfo(data)

Update the meta info of the given offer.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiUpdateOfferMetaInfoRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiUpdateOfferMetaInfoRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
    // Offer meta info to update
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

const data = await apiInstance.updateOfferMetaInfo(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadMetaInfo**| Offer meta info to update |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined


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
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateOfferPrice**
> UpdateProductPriceResponse updateOfferPrice(data)

Add new usage dimensions or update existing dimension rates (at negotiated rates) on a released AWS private offer. AWS validates whether modifying an existing dimension is permitted. A new dimension must already exist on the product\'s public offer.

### Example


```typescript
import { createConfiguration, OfferApi } from '';
import type { OfferApiUpdateOfferPriceRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferApi(configuration);

const request: OfferApiUpdateOfferPriceRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer ID
  offerId: "offerId_example",
    // the unified pricing changes
  data: {
    plans: [
      {
        commits: [
          {
            billingFrequency: {
              length: 1,
              unit: "DAY",
            },
            contractDuration: {
              length: 1,
              unit: "DAY",
            },
            key: "key_example",
            paymentOption: ,
            quantity: 1,
            rate: 3.14,
            term: ,
          },
        ],
        dimensions: [
          {
            category: "category_example",
            description: "description_example",
            key: "key_example",
            name: "name_example",
            rate: 3.14,
            regionalRates: [
              {
                rate: 3.14,
                region: "region_example",
              },
            ],
            unit: "unit_example",
          },
        ],
        planId: "planId_example",
        state: "active",
      },
    ],
    propagateToPrivateOffers: true,
    skipProductUpdate: true,
  },
};

const data = await apiInstance.updateOfferPrice(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **UpdateProductPriceRequest**| the unified pricing changes |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerId** | [**string**] | Offer ID | defaults to undefined


### Return type

**UpdateProductPriceResponse**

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


