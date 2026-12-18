# .OfferSetApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createOfferSet**](OfferSetApi.md#createOfferSet) | **POST** /org/{orgId}/offerSet | Create offer set
[**getOfferSet**](OfferSetApi.md#getOfferSet) | **GET** /org/{orgId}/offerSet/{offerSetId} | Get offer set
[**listOfferSets**](OfferSetApi.md#listOfferSets) | **GET** /org/{orgId}/offerSet | List offer sets


# **createOfferSet**
> CreateOfferSetParams createOfferSet(data)

Create an offer set: 2 to 15 private offers created together, at most one per product. All products must have the same partner, service and partner account, and on AWS every offer must list the same buyerAwsAccountIds. info.buyerNotes is required (at most 1000 bytes), metaInfo.internalNote is at most 1000 bytes, and each offer is validated as in CreateOffer and takes the offer set\'s expireTime. The offer set is saved as DRAFT with its offers; for AWS, creating and releasing it in AWS Marketplace then runs in the background. Returns the offer set with the created offers.

### Example


```typescript
import { createConfiguration, OfferSetApi } from '';
import type { OfferSetApiCreateOfferSetRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferSetApi(configuration);

const request: OfferSetApiCreateOfferSetRequest = {
    // Organization ID
  orgId: "orgId_example",
    // OfferSet to create
  data: {
    buyerIDs: [
      "buyerIDs_example",
    ],
    createdBy: "createdBy_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    expireTime: new Date('1970-01-01T00:00:00.00Z'),
    externalID: "externalID_example",
    id: "id_example",
    info: {
      awsSolutionID: "awsSolutionID_example",
      buyerAwsAccountIds: [
        "buyerAwsAccountIds_example",
      ],
      buyerNotes: "buyerNotes_example",
    },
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
    offers: [
      {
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
    ],
    organizationID: "organizationID_example",
    partner: "",
    partnerID: "partnerID_example",
    service: "DEFAULT",
    status: "",
  },
};

const data = await apiInstance.createOfferSet(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **CreateOfferSetParams**| OfferSet to create |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**CreateOfferSetParams**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Invalid body, offer count or notes; an unknown or mismatched product; or an offer that fails validation |  -  |
**405** | Method not allowed |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getOfferSet**
> CreateOfferSetParams getOfferSet()

Get the offer set by the given offer set ID, with its offers. An offer that cannot be read is left out of offers.

### Example


```typescript
import { createConfiguration, OfferSetApi } from '';
import type { OfferSetApiGetOfferSetRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferSetApi(configuration);

const request: OfferSetApiGetOfferSetRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Offer Set ID
  offerSetId: "offerSetId_example",
};

const data = await apiInstance.getOfferSet(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **offerSetId** | [**string**] | Offer Set ID | defaults to undefined


### Return type

**CreateOfferSetParams**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | the OfferSet Object |  -  |
**400** | Bad request error |  -  |
**404** | No offer set with this ID in the organization |  -  |
**405** | Method not allowed |  -  |
**500** | Internal error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listOfferSets**
> CrudListBaseResponseOrmWorkloadOfferSet listOfferSets()

List offer sets under the given organization with filtering, sorting, and pagination using CRUD query language.

### Example


```typescript
import { createConfiguration, OfferSetApi } from '';
import type { OfferSetApiListOfferSetsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new OfferSetApi(configuration);

const request: OfferSetApiListOfferSetsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Number of items per page (default 10, max 1000) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // LISP-style filter expression (e.g., (= status \'ACTIVE\')); an unparsable filter returns 400, text after the first complete expression is ignored, and a filter on an unknown field returns 500 (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (e.g., \'creation_time:desc,name:asc\' or \'-creation_time,name\'). Unless creation_time is one of them, creation_time descending is added as the last sort key. (optional)
  s: "s_example",
};

const data = await apiInstance.listOfferSets(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 10, max 1000) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., (&#x3D; status \&#39;ACTIVE\&#39;)); an unparsable filter returns 400, text after the first complete expression is ignored, and a filter on an unknown field returns 500 | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;). Unless creation_time is one of them, creation_time descending is added as the last sort key. | (optional) defaults to undefined


### Return type

**CrudListBaseResponseOrmWorkloadOfferSet**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Paginated list of offer sets |  -  |
**400** | Bad request error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


