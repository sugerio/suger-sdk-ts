# .ProductApi

All URIs are relative to *https://api.suger.cloud*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createOrUpdateDraftProduct**](ProductApi.md#createOrUpdateDraftProduct) | **POST** /org/{orgId}/draftProduct | create or update draft product
[**createProduct**](ProductApi.md#createProduct) | **POST** /org/{orgId}/product | create product
[**deleteProduct**](ProductApi.md#deleteProduct) | **DELETE** /org/{orgId}/product/{productId} | delete product
[**getProduct**](ProductApi.md#getProduct) | **GET** /org/{orgId}/product/{productId} | get product
[**listProductMeteringDimensions**](ProductApi.md#listProductMeteringDimensions) | **GET** /org/{orgId}/product/{productId}/dimension | list metering dimensions of product
[**listProducts**](ProductApi.md#listProducts) | **GET** /org/{orgId}/product | list products
[**listProductsByPartner**](ProductApi.md#listProductsByPartner) | **GET** /org/{orgId}/partner/{partner}/product | list products by partner
[**publishProduct**](ProductApi.md#publishProduct) | **PATCH** /org/{orgId}/product/{productId}/publish | publish product
[**queryProducts**](ProductApi.md#queryProducts) | **GET** /org/{orgId}/product/query | query products
[**updateProduct**](ProductApi.md#updateProduct) | **PATCH** /org/{orgId}/product/{productId} | update product
[**updateProductFulfillmentUrl**](ProductApi.md#updateProductFulfillmentUrl) | **PATCH** /org/{orgId}/product/{productId}/fulfillmentUrl | update product fulfillment url
[**updateProductMetaInfo**](ProductApi.md#updateProductMetaInfo) | **PATCH** /org/{orgId}/product/{productId}/metaInfo | update product meta info
[**updateProductPrice**](ProductApi.md#updateProductPrice) | **PATCH** /org/{orgId}/product/{productId}/price | Update product pricing (unified format)
[**updateProductPricing**](ProductApi.md#updateProductPricing) | **PATCH** /org/{orgId}/product/{productId}/pricing | update product pricing
[**updateProductTargeting**](ProductApi.md#updateProductTargeting) | **PATCH** /org/{orgId}/product/{productId}/targeting | update product allowlist


# **createOrUpdateDraftProduct**
> WorkloadProduct createOrUpdateDraftProduct(data)

Create a new draft product or update the existing draft product. When updating draft product, the product.ID is required. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiCreateOrUpdateDraftProductRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiCreateOrUpdateDraftProductRequest = {
    // Organization ID
  orgId: "orgId_example",
    // the draft product to create
  data: {
    createdBy: "createdBy_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    externalID: "externalID_example",
    fulfillmentUrl: "fulfillmentUrl_example",
    id: "id_example",
    info: {
      alibabaProduct: {
        auditFailMsg: "auditFailMsg_example",
        auditStatus: "auditStatus_example",
        auditTime: 1,
        code: "code_example",
        description: "description_example",
        frontCategoryId: 1,
        gmtCreated: 1,
        gmtModified: 1,
        name: "name_example",
        picUrl: "picUrl_example",
        productExtras: {
          productExtra: [
            {
              key: "key_example",
              label: "label_example",
              order: 1,
              type: "type_example",
              values: {},
            },
          ],
        },
        productSkus: {
          productSku: [
            {
              chargeType: "chargeType_example",
              code: "code_example",
              constraints: "constraints_example",
              hidden: true,
              modules: {
                module: [
                  {
                    code: "code_example",
                    id: "id_example",
                    name: "name_example",
                    properties: {
                      property: [
                        {
                          displayUnit: "displayUnit_example",
                          key: "key_example",
                          name: "name_example",
                          propertyValues: {
                            propertyValue: [
                              {
                                displayName: "displayName_example",
                                max: "max_example",
                                min: "min_example",
                                remark: "remark_example",
                                step: "step_example",
                                type: "type_example",
                                value: "value_example",
                              },
                            ],
                          },
                          showType: "showType_example",
                        },
                      ],
                    },
                  },
                ],
              },
              name: "name_example",
              orderPeriods: {
                orderPeriod: [
                  {
                    name: "name_example",
                    periodType: "periodType_example",
                  },
                ],
              },
            },
          ],
        },
        requestId: "requestId_example",
        score: 3.14,
        shopInfo: {
          emails: "emails_example",
          id: 1,
          name: "name_example",
          telephones: {
            telephone: [
              "telephone_example",
            ],
          },
          wangWangs: {
            wangWang: [
              {
                remark: "remark_example",
                userName: "userName_example",
              },
            ],
          },
        },
        shortDescription: "shortDescription_example",
        status: "status_example",
        supplierPk: 1,
        type: "type_example",
        useCount: 1,
      },
      attributes: {
        "key": "key_example",
      },
      awsAmiProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsContainerProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsMachineLearningProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsProfessionalServicesProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsPurchaseConstraints: {
        multipleDimensionSelection: ,
        quantityConfiguration: ,
      },
      awsSaasProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsServiceIntegratedProduct: ,
      awsSnsSubscriptions: [
        {
          endpoint: "endpoint_example",
          protocol: "protocol_example",
          status: "UNKNOWN",
          subscriptionArn: "subscriptionArn_example",
          topicArn: "topicArn_example",
        },
      ],
      azureProduct: {
        availabilities: [
          {
            emailAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            enterpriseLicensing: "enterpriseLicensing_example",
            id: "id_example",
            resourceType: "resourceType_example",
            subscriptionAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            visibility: "visibility_example",
          },
        ],
        branches: [
          {
            currentDraftInstanceID: "currentDraftInstanceID_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            module: "module_example",
            resourceType: "resourceType_example",
            type: "type_example",
            variantID: "variantID_example",
          },
        ],
        externalIDs: [
          {
            type: "type_example",
            value: "value_example",
          },
        ],
        id: "id_example",
        isModularPublishing: true,
        listings: [
          {
            accessInformation: "accessInformation_example",
            assets: [
              {
                description: "description_example",
                fileName: "fileName_example",
                fileSasUri: "fileSasUri_example",
                friendlyName: "friendlyName_example",
                id: "id_example",
                order: 1,
                publisherDefinedSasUri: "publisherDefinedSasUri_example",
                resourceType: "ListingAsset",
                state: "PendingUpload",
                type: "type_example",
              },
            ],
            compatibleProducts: [
              "compatibleProducts_example",
            ],
            description: "description_example",
            gettingStartedInstructions: "gettingStartedInstructions_example",
            id: "id_example",
            keywords: [
              "keywords_example",
            ],
            languageCode: "languageCode_example",
            listingContacts: [
              {
                email: "email_example",
                name: "name_example",
                phone: "phone_example",
                type: "CustomerSupport",
                uri: "uri_example",
              },
            ],
            listingUris: [
              {
                displayText: "displayText_example",
                subtype: "subtype_example",
                type: "type_example",
                uri: "uri_example",
              },
            ],
            productDisplayName: "productDisplayName_example",
            publisherName: "publisherName_example",
            resourceType: "AzureListing",
            shortDescription: "shortDescription_example",
            summary: "summary_example",
            title: "title_example",
          },
        ],
        name: "name_example",
        packageConfigurations: [
          {
            azureActiveDirectoryApplicationID: "azureActiveDirectoryApplicationID_example",
            azureActiveDirectoryTenantID: "azureActiveDirectoryTenantID_example",
            connectionWebhook: "connectionWebhook_example",
            id: "id_example",
            landingPageUri: "landingPageUri_example",
            resourceType: "AzureSoftwareAsAServicePackageConfiguration",
          },
        ],
        plans: [
          {
            schema: "schema_example",
            autoActivation: true,
            autoActivationConfiguration: ,
            externalId: "externalId_example",
            id: "id_example",
            lifecycleState: "notAvailable",
            offerPricingType: ,
            plan: "plan_example",
            planName: "planName_example",
            pricing: {
              customMeters: {
                meters: {},
                priceInputOption: "perMarket",
              },
              licenseModel: "byol",
              recurrentPrice: {
                priceInputOption: "perMarket",
                prices: [
                  {
                    billingFrequency: ,
                    billingTerm: {
                      type: "day",
                      value: 3.14,
                    },
                    contractDuration: ,
                    flexibleSchedule: ,
                    paymentOption: {
                      type: "day",
                      value: 3.14,
                    },
                    pricePerPaymentInUsd: 3.14,
                    prices: [
                      {
                        currency: "currency_example",
                        markets: [
                          "markets_example",
                        ],
                        price: 3.14,
                        prices: {},
                      },
                    ],
                    renewalBehavior: "renewToPrivateOffer",
                    renewalBillingFrequency: {
                      type: "day",
                      value: 3.14,
                    },
                    renewalContractDuration: {
                      type: "day",
                      value: 3.14,
                    },
                  },
                ],
                recurrentPriceMode: "flatRate",
                userLimits: {
                  max: 3.14,
                  min: 3.14,
                },
              },
              systemMeterPricing: {
                price: 3.14,
                priceInputOption: "perCore",
                prices: [
                  {
                    currency: "currency_example",
                    markets: [
                      "markets_example",
                    ],
                    price: 3.14,
                    prices: {},
                  },
                ],
              },
            },
            product: "product_example",
            resourceName: "resourceName_example",
            softwareReservation: {
              paymentSchedule: {
                type: "day",
                value: 3.14,
              },
              reservationDuration: {
                type: "day",
                value: 3.14,
              },
              vmPrices: {
                "key": {
                  flexibleSchedule: ,
                  quantity: 3.14,
                  unitPricePerPaymentPeriodInUsd: 3.14,
                },
              },
            },
            subType: "subType_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
            visibility: "visible",
          },
        ],
        properties: [
          {
            additionalCategories: [
              "additionalCategories_example",
            ],
            appVersion: "appVersion_example",
            applicableProducts: [
              "applicableProducts_example",
            ],
            categories: [
              "categories_example",
            ],
            customAmendments: [
              "customAmendments_example",
            ],
            extendedProperties: [
              "extendedProperties_example",
            ],
            globalAmendmentTerms: "globalAmendmentTerms_example",
            hideKeys: [
              "hideKeys_example",
            ],
            id: "id_example",
            industries: [
              "industries_example",
            ],
            leveledCategories: {},
            leveledIndustries: {},
            marketingOnlyChange: true,
            productTags: [
              "productTags_example",
            ],
            resourceType: "resourceType_example",
            submissionVersion: "submissionVersion_example",
            termsOfUse: "termsOfUse_example",
            useEnterpriseContract: true,
          },
        ],
        resourceType: "resourceType_example",
        setup: ,
        submissions: [
          {
            areResourcesReady: true,
            friendlyName: "friendlyName_example",
            id: "id_example",
            pendingUpdateInfo: {
              status: "status_example",
              updateType: "updateType_example",
            },
            publishedTimeInUtc: new Date('1970-01-01T00:00:00.00Z'),
            releaseNumber: 1,
            resourceType: "Submission",
            resources: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            state: "Inprogress",
            subState: "InDraft",
            targets: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            variantResources: [
              {
                resources: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                variantID: "variantID_example",
              },
            ],
          },
        ],
        variants: [
          {
            azureGovernmentCertifications: [
              {
                title: "title_example",
                uri: "uri_example",
                validationResults: [
                  {
                    errorMessage: "errorMessage_example",
                    memberNames: [
                      "memberNames_example",
                    ],
                  },
                ],
              },
            ],
            cloudAvailabilities: [
              "cloudAvailabilities_example",
            ],
            conversionPaths: "conversionPaths_example",
            extendedProperties: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            externalID: "externalID_example",
            featureAvailabilities: [
              {
                customMeters: [
                  {
                    displayName: "displayName_example",
                    id: "id_example",
                    includedBaseQuantities: [
                      {
                        isInfinite: true,
                        quantity: 3.14,
                        recurringUnit: "Monthly",
                      },
                    ],
                    isEnabled: true,
                    priceInUsd: 3.14,
                    uniqueID: "uniqueID_example",
                    unitOfMeasure: "unitOfMeasure_example",
                  },
                ],
                id: "id_example",
                isHidden: true,
                marketStates: [
                  {
                    marketCode: "marketCode_example",
                    state: "Disabled",
                  },
                ],
                markets: [
                  {
                    friendlyName: "friendlyName_example",
                    marketCode: "marketCode_example",
                  },
                ],
                priceSchedules: [
                  {
                    dateTimeRange: {
                      endAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                      startAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                    },
                    friendlyName: "friendlyName_example",
                    isBaseSchedule: true,
                    marketCodes: [
                      "marketCodes_example",
                    ],
                    schedules: [
                      {
                        priceCadence: {
                          type: "Month",
                          value: 1,
                        },
                        pricingModel: "Flat",
                        pricingUnits: [
                          {
                            isUnlimitedUnit: true,
                            lowerUnit: 1,
                            name: "sharedcore",
                            unitType: "unitType_example",
                            upperUnit: 1,
                          },
                        ],
                        retailPrice: {
                          currencyCode: "currencyCode_example",
                          openPrice: 3.14,
                          priceTierID: "priceTierID_example",
                        },
                      },
                    ],
                  },
                ],
                properties: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                resourceType: "resourceType_example",
                subscriptionAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                tenantAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                trial: {
                  dateTimeRange: {
                    endAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                    startAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                  },
                  duration: 1,
                  durationType: "Minute",
                  type: "NoTrial",
                },
                visibility: "Public",
              },
            ],
            friendlyName: "friendlyName_example",
            id: "id_example",
            leadGenID: "leadGenID_example",
            referenceVariantID: "referenceVariantID_example",
            resourceType: "AzureSkuVariant",
            state: "InActive",
            subType: "solution-template",
          },
        ],
      },
      azureProductResource: {
        customerLeads: {
          schema: "schema_example",
          blobLeadConfiguration: {},
          dynamicsLeadConfiguration: {},
          emailLeadConfiguration: {},
          httpsEndpointLeadConfiguration: {},
          id: "id_example",
          leadDestination: "none",
          marketoLeadConfiguration: {},
          product: "product_example",
          resourceName: "resourceName_example",
          salesforceLeadConfiguration: {},
          tableLeadConfiguration: {},
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listing: {
          schema: "schema_example",
          cloudSolutionProviderContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          cloudSolutionProviderMarketingMaterials: "cloudSolutionProviderMarketingMaterials_example",
          description: "description_example",
          engineeringContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          generalLinks: [
            {
              displayText: "displayText_example",
              link: "link_example",
            },
          ],
          gettingStartedInstructions: "gettingStartedInstructions_example",
          gloabalSupportWebsite: "gloabalSupportWebsite_example",
          governmentSupportWebsite: "governmentSupportWebsite_example",
          id: "id_example",
          kind: "azureSaaS",
          languageId: "languageId_example",
          lifecycleState: ,
          privacyPolicyLink: "privacyPolicyLink_example",
          product: "product_example",
          resourceName: "resourceName_example",
          searchKeywords: [
            "searchKeywords_example",
          ],
          searchResultSummary: "searchResultSummary_example",
          shortDescription: "shortDescription_example",
          supportContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          title: "title_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listingAssets: [
          {
            schema: "schema_example",
            description: "description_example",
            displayOrder: 1,
            fileName: "fileName_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            kind: "azure",
            languageId: "languageId_example",
            lifecycleState: ,
            listing: "listing_example",
            product: "product_example",
            resourceName: "resourceName_example",
            type: "azureLogoSmall",
            url: "url_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
          },
        ],
        plans: [
          {
            containerTechnicalConfiguration: {
              schema: "schema_example",
              clusterExtensionType: "clusterExtensionType_example",
              cnabReferences: [
                {
                  digest: "digest_example",
                  registryName: "registryName_example",
                  repositoryName: "repositoryName_example",
                  resourceGroupName: "resourceGroupName_example",
                  subscriptionID: "subscriptionID_example",
                  tag: "tag_example",
                  tenantID: "tenantID_example",
                },
              ],
              id: "id_example",
              payloadType: "payloadType_example",
              plan: "plan_example",
              product: "product_example",
            },
            plan: {
              schema: "schema_example",
              alias: "alias_example",
              azureGovernmentCertifications: [
                {
                  link: "link_example",
                  name: "name_example",
                },
              ],
              azureRegions: [
                "azureRegions_example",
              ],
              deprecationSchedule: {
                schema: "schema_example",
                alternative: {
                  plan: {},
                  product: {},
                },
                date: "date_example",
                dateOffset: "dateOffset_example",
                reason: "criticalSecurityIssue",
              },
              displayRank: 1,
              id: "id_example",
              identity: {
                externalId: "externalId_example",
              },
              lifecycleState: "notAvailable",
              product: "product_example",
              resourceName: "resourceName_example",
              subtype: "managedApplication",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            planListing: {
              schema: "schema_example",
              description: "description_example",
              id: "id_example",
              kind: "azureVM-plan",
              languageId: "languageId_example",
              lifecycleState: "notAvailable",
              name: "name_example",
              plan: "plan_example",
              product: "product_example",
              resourceName: "resourceName_example",
              summary: "summary_example",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            priceAndAvailabilityPlan: {
              schema: "schema_example",
              audience: "public",
              billingTag: "billingTag_example",
              id: "id_example",
              markets: [
                "markets_example",
              ],
              meterDefine: "meterDefine_example",
              plan: "plan_example",
              pricing: {
                corePricing: {
                  price: 3.14,
                  priceInputOption: "free",
                  pricePerCore: 3.14,
                  pricePerCoreSize: {},
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
                customMeters: {
                  meters: {
                    "key": {
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      includedQuantities: [
                        {
                          billingTerm: {
                            type: "day",
                            value: 3.14,
                          },
                          contractDuration: {
                            type: "day",
                            value: 3.14,
                          },
                          isInfinite: true,
                          quantity: 3.14,
                        },
                      ],
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                    },
                  },
                  priceInputOption: "perMarket",
                },
                licenseModel: "byol",
                recurrentPrice: {
                  priceInputOption: "perMarket",
                  prices: [
                    {
                      billingFrequency: ,
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      contractDuration: ,
                      flexibleSchedule: ,
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                      renewalBehavior: "renewToPrivateOffer",
                      renewalBillingFrequency: {
                        type: "day",
                        value: 3.14,
                      },
                      renewalContractDuration: {
                        type: "day",
                        value: 3.14,
                      },
                    },
                  ],
                  recurrentPriceMode: "flatRate",
                  userLimits: {
                    max: 3.14,
                    min: 3.14,
                  },
                },
                systemMeterPricing: {
                  price: 3.14,
                  priceInputOption: "perCore",
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
              },
              privateAudiences: [
                {
                  id: "id_example",
                  label: "label_example",
                  type: "none",
                },
              ],
              product: "product_example",
              resourceName: "resourceName_example",
              softwareReservation: [
                {
                  percentageSave: 3.14,
                  term: 3.14,
                  type: "month",
                },
              ],
              trial: {
                type: "day",
                value: 3.14,
              },
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
              visibility: "visible",
            },
            vmTechnicalConfiguration: {
              schema: "schema_example",
              id: "id_example",
              plan: "plan_example",
              product: "product_example",
              skus: [
                {
                  imageType: "imageType_example",
                  securityType: [
                    "securityType_example",
                  ],
                  skuId: "skuId_example",
                },
              ],
            },
          },
        ],
        priceAndAvailabilityCustomMeter: {
          schema: "schema_example",
          customMeters: {
            "key": {
              displayName: "displayName_example",
              price: 3.14,
              unitOfMeasure: "unitOfMeasure_example",
            },
          },
          id: "id_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        priceAndAvailabilityOffer: {
          schema: "schema_example",
          id: "id_example",
          previewAudiences: [
            {
              id: "id_example",
              label: "label_example",
              type: "none",
            },
          ],
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        product: {
          schema: "schema_example",
          alias: "alias_example",
          id: "id_example",
          identity: {
            externalId: "externalId_example",
          },
          lifecycleState: "notAvailable",
          productGroup: "productGroup_example",
          resourceName: "resourceName_example",
          type: "azureApplication",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        property: {
          schema: "schema_example",
          appVersion: "appVersion_example",
          categories: {
            "key": [
              "key_example",
            ],
          },
          cloudIndustries: {
            "key": [
              "key_example",
            ],
          },
          customAmendments: [
            {
              tenants: {
                manualEntries: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
              },
              terms: "terms_example",
            },
          ],
          id: "id_example",
          industries: {
            "key": [
              "key_example",
            ],
          },
          kind: "azureSaaS",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          standardContractAmendment: "standardContractAmendment_example",
          termsConditions: "custom",
          termsOfUse: "termsOfUse_example",
          termsOfUseUrl: "termsOfUseUrl_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        reseller: {
          schema: "schema_example",
          audiences: [
            {
              description: "description_example",
              resourceId: "resourceId_example",
              type: "subscription",
            },
          ],
          id: "id_example",
          product: "product_example",
          resellerChannelState: "resellerChannelState_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        setup: {
          schema: "schema_example",
          accessUrl: "accessUrl_example",
          callToAction: "free",
          id: "id_example",
          product: "product_example",
          requireLicenseForInstall: true,
          resourceName: "resourceName_example",
          sellThroughMicrosoft: true,
          useMicrosoftLicenseManagementService: true,
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        submission: {
          schema: "schema_example",
          created: "created_example",
          deprecationSchedule: {
            schema: "schema_example",
            alternative: {
              plan: {},
              product: {},
            },
            date: "date_example",
            dateOffset: "dateOffset_example",
            reason: "criticalSecurityIssue",
          },
          id: "id_example",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          result: "succeeded",
          status: "notStarted",
          target: {
            targetId: "targetId_example",
            targetType: "flight",
          },
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        technicalConfiguration: {
          schema: "schema_example",
          azureAdAppId: "azureAdAppId_example",
          azureAdTenantId: "azureAdTenantId_example",
          connectionWebhook: "connectionWebhook_example",
          id: "id_example",
          landingPageUrl: "landingPageUrl_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
      },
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
      companyID: "companyID_example",
      currency: "currency_example",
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
      eulaType: ,
      eulaUrl: "eulaUrl_example",
      gcpProduct: {
        createTime: new Date('1970-01-01T00:00:00.00Z'),
        derivedDiscoveryState: {
          accessState: "ALLUSERS_ACCESSIBLE",
          searchState: "ADMIN_OVERRIDE_UNSEARCHABLE",
        },
        id: "id_example",
        lastPublishTime: new Date('1970-01-01T00:00:00.00Z'),
        listingSpec: {
          externalAccountSpec: {
            loginUri: "loginUri_example",
            signupUri: "signupUri_example",
            singleSignOnUri: "singleSignOnUri_example",
          },
          listingType: "BillingIntegratedManagedService",
          marketingSpec: {
            description: "description_example",
            displayNames: [
              "displayNames_example",
            ],
            documentationSpecs: [
              {
                description: "description_example",
                title: "title_example",
                uri: "uri_example",
              },
            ],
            eulaUrl: "eulaUrl_example",
            externalLicenseSpecs: [
              {
                description: "description_example",
                uri: "uri_example",
              },
            ],
            externalMarketingUrl: "externalMarketingUrl_example",
            icon: "icon_example",
            searchCategories: [
              "searchCategories_example",
            ],
            searchDescription: "searchDescription_example",
            searchKeywords: [
              "searchKeywords_example",
            ],
            signupUri: "signupUri_example",
            supportSpec: {
              description: "description_example",
              email: "email_example",
              uri: "uri_example",
            },
            tagLine: "tagLine_example",
            title: "title_example",
          },
          purchaseSpec: {
            features: [
              {
                description: "description_example",
                name: "name_example",
                title: "title_example",
              },
            ],
            metrics: [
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
            purchaseOptionSpecs: [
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
          },
          termsSpec: {
            eulaUri: "eulaUri_example",
            inlineEula: {},
            standardEula: {},
          },
        },
        marketplace: "marketplaces/google-cloud",
        name: "name_example",
        revisionCreateTime: new Date('1970-01-01T00:00:00.00Z'),
        revisionId: "revisionId_example",
        service: "service_example",
        serviceConfig: {
          billing: {
            metrics: [
              "metrics_example",
            ],
          },
          metrics: [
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
          name: "name_example",
          producerProjectId: "producerProjectId_example",
          title: "title_example",
        },
        standardOffers: [
          {
            effectiveTime: new Date('1970-01-01T00:00:00.00Z'),
            expireTime: new Date('1970-01-01T00:00:00.00Z'),
            name: "name_example",
            serviceLevel: "serviceLevel_example",
            title: "title_example",
          },
        ],
        validationSummary: ,
      },
      oracleProduct: {
        headline: "headline_example",
        iconURL: "iconURL_example",
        keywords: "keywords_example",
        lifecycleState: "lifecycleState_example",
        listingID: "listingID_example",
        listingRevisionID: "listingRevisionID_example",
        listingRevisionStatus: "listingRevisionStatus_example",
        listingType: "listingType_example",
        longDescription: "longDescription_example",
        name: "name_example",
        packageType: "packageType_example",
        pricingPlans: [
          {
            billingFrequency: "billingFrequency_example",
            description: "description_example",
            dimensions: [
              {
                billingFrequency: "billingFrequency_example",
                description: "description_example",
                includedQuantity: 3.14,
                metricType: "metricType_example",
                name: "name_example",
                rates: [
                  {
                    currency: "currency_example",
                    rate: 3.14,
                  },
                ],
              },
            ],
            name: "name_example",
            planDuration: "planDuration_example",
            planType: "planType_example",
            rates: [
              {
                currency: "currency_example",
                rate: 3.14,
              },
            ],
          },
        ],
        pricingType: "pricingType_example",
        shortDescription: "shortDescription_example",
        supportContacts: [
          {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            subject: "subject_example",
          },
        ],
        supportLinks: [
          {
            name: "name_example",
            url: "url_example",
          },
        ],
        tagline: "tagline_example",
        usageInformation: "usageInformation_example",
        version: ,
      },
      pendingSubmission: ,
      refundCancellationPolicy: "refundCancellationPolicy_example",
      sellerNotes: "sellerNotes_example",
      snowflakeProduct: {
        additionalRegions: "additionalRegions_example",
        applicationPackageName: "applicationPackageName_example",
        attachedShare: "attachedShare_example",
        autofulfillment: true,
        comment: "comment_example",
        createdOn: new Date('1970-01-01T00:00:00.00Z'),
        customizedContactInfo: "customizedContactInfo_example",
        defaultPricingPlan: {
          allowEarlyAccess: true,
          baseFee: 3.14,
          billingDuration: 1,
          currency: "currency_example",
          freeUnitKind: "freeUnitKind_example",
          freeUnits: 3.14,
          installmentSchedule: {
            defaultInstallmentAmount: 3.14,
            installmentDuration: 3.14,
            overriddenInstallments: [
              {
                installmentAmount: 3.14,
                installmentNumber: 3.14,
              },
            ],
          },
          isAutoRenewable: true,
          maxFee: 3.14,
          paymentType: "paymentType_example",
          trialUsageLimit: 3.14,
          trialUsageUnit: "trialUsageUnit_example",
          type: "type_example",
          usageUnitKind: "usageUnitKind_example",
          usageUnitPrice: 3.14,
        },
        detailedTargetAccounts: [
          {
            accountIdentifier: "accountIdentifier_example",
            companyName: "companyName_example",
          },
        ],
        distribution: "distribution_example",
        evaluationPlan: "evaluationPlan_example",
        firstPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        flags: "flags_example",
        fulfillmentType: "fulfillmentType_example",
        globalName: "globalName_example",
        isMountlessQueryable: true,
        lastApprovedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastSubmittedOn: new Date('1970-01-01T00:00:00.00Z'),
        listingType: "listingType_example",
        metadata: {
          areTermsProvidedOffline: true,
          businessNeeds: {},
          description: "description_example",
          hasFreeSampleData: true,
          isWithStandardTerms: true,
          paidAttributes: {},
          share: "share_example",
          title: "title_example",
          usage: {},
        },
        monetizationVersion: "monetizationVersion_example",
        name: "name_example",
        pricingPlans: [
          {
            baseFee: 3.14,
            billingDurationMonths: "0",
            comment: "comment_example",
            contractDurationMonths: "0",
            contractType: "contractType_example",
            currency: "currency_example",
            displayName: "displayName_example",
            metadata: {
              "key": "key_example",
            },
            name: "name_example",
            pricingModel: "pricingModel_example",
            salesMotion: "salesMotion_example",
            state: "state_example",
            updatedOn: new Date('1970-01-01T00:00:00.00Z'),
            usageDetails: {
              freeUnitKind: "freeUnitKind_example",
              freeUnits: 3.14,
              maxFee: 3.14,
              providerUsageCharges: [
                {
                  description: "description_example",
                  name: "name_example",
                  pricePerUnit: 3.14,
                  unit: "unit_example",
                },
              ],
              usageUnitKind: "usageUnitKind_example",
              usageUnitPrice: 3.14,
            },
            visibility: "visibility_example",
          },
        ],
        _private: true,
        productTypes: [
          {
            isAddon: true,
            type: "type_example",
          },
        ],
        profileName: "profileName_example",
        publishOnApproval: true,
        regions: "regions_example",
        rejectedOn: new Date('1970-01-01T00:00:00.00Z'),
        rejectedReason: "rejectedReason_example",
        replicationSchedule: "replicationSchedule_example",
        retiredOn: new Date('1970-01-01T00:00:00.00Z'),
        scheduledDropTime: new Date('1970-01-01T00:00:00.00Z'),
        shareType: "shareType_example",
        state: "state_example",
        targetAccounts: "targetAccounts_example",
        trialDetails: {
          description: "description_example",
          trialTimeLimit: 3.14,
          trialType: "trialType_example",
        },
        unpublishedByAdminReason: "unpublishedByAdminReason_example",
        updatedOn: new Date('1970-01-01T00:00:00.00Z'),
      },
      stripeProduct: {
        active: true,
        created: 1,
        description: "description_example",
        id: "id_example",
        images: [
          "images_example",
        ],
        livemode: true,
        marketingFeatures: [
          {
            name: "name_example",
          },
        ],
        metadata: {
          "key": "key_example",
        },
        name: "name_example",
        object: "object_example",
        packageDimensions: ,
        shippable: true,
        statementDescriptor: "statementDescriptor_example",
        taxCode: {},
        unitLabel: "unitLabel_example",
        updated: 1,
        url: "url_example",
      },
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
    organizationID: "organizationID_example",
    partner: "",
    partnerID: "partnerID_example",
    productType: "UNKNOWN",
    sellerID: "sellerID_example",
    service: "DEFAULT",
    status: "status_example",
  },
};

const data = await apiInstance.createOrUpdateDraftProduct(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadProduct**| the draft product to create |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**WorkloadProduct**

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

# **createProduct**
> WorkloadProduct createProduct(data)

create a new product in the marketplace. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiCreateProductRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiCreateProductRequest = {
    // Organization ID
  orgId: "orgId_example",
    // the product to create
  data: {
    createdBy: "createdBy_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    externalID: "externalID_example",
    fulfillmentUrl: "fulfillmentUrl_example",
    id: "id_example",
    info: {
      alibabaProduct: {
        auditFailMsg: "auditFailMsg_example",
        auditStatus: "auditStatus_example",
        auditTime: 1,
        code: "code_example",
        description: "description_example",
        frontCategoryId: 1,
        gmtCreated: 1,
        gmtModified: 1,
        name: "name_example",
        picUrl: "picUrl_example",
        productExtras: {
          productExtra: [
            {
              key: "key_example",
              label: "label_example",
              order: 1,
              type: "type_example",
              values: {},
            },
          ],
        },
        productSkus: {
          productSku: [
            {
              chargeType: "chargeType_example",
              code: "code_example",
              constraints: "constraints_example",
              hidden: true,
              modules: {
                module: [
                  {
                    code: "code_example",
                    id: "id_example",
                    name: "name_example",
                    properties: {
                      property: [
                        {
                          displayUnit: "displayUnit_example",
                          key: "key_example",
                          name: "name_example",
                          propertyValues: {
                            propertyValue: [
                              {
                                displayName: "displayName_example",
                                max: "max_example",
                                min: "min_example",
                                remark: "remark_example",
                                step: "step_example",
                                type: "type_example",
                                value: "value_example",
                              },
                            ],
                          },
                          showType: "showType_example",
                        },
                      ],
                    },
                  },
                ],
              },
              name: "name_example",
              orderPeriods: {
                orderPeriod: [
                  {
                    name: "name_example",
                    periodType: "periodType_example",
                  },
                ],
              },
            },
          ],
        },
        requestId: "requestId_example",
        score: 3.14,
        shopInfo: {
          emails: "emails_example",
          id: 1,
          name: "name_example",
          telephones: {
            telephone: [
              "telephone_example",
            ],
          },
          wangWangs: {
            wangWang: [
              {
                remark: "remark_example",
                userName: "userName_example",
              },
            ],
          },
        },
        shortDescription: "shortDescription_example",
        status: "status_example",
        supplierPk: 1,
        type: "type_example",
        useCount: 1,
      },
      attributes: {
        "key": "key_example",
      },
      awsAmiProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsContainerProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsMachineLearningProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsProfessionalServicesProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsPurchaseConstraints: {
        multipleDimensionSelection: ,
        quantityConfiguration: ,
      },
      awsSaasProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsServiceIntegratedProduct: ,
      awsSnsSubscriptions: [
        {
          endpoint: "endpoint_example",
          protocol: "protocol_example",
          status: "UNKNOWN",
          subscriptionArn: "subscriptionArn_example",
          topicArn: "topicArn_example",
        },
      ],
      azureProduct: {
        availabilities: [
          {
            emailAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            enterpriseLicensing: "enterpriseLicensing_example",
            id: "id_example",
            resourceType: "resourceType_example",
            subscriptionAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            visibility: "visibility_example",
          },
        ],
        branches: [
          {
            currentDraftInstanceID: "currentDraftInstanceID_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            module: "module_example",
            resourceType: "resourceType_example",
            type: "type_example",
            variantID: "variantID_example",
          },
        ],
        externalIDs: [
          {
            type: "type_example",
            value: "value_example",
          },
        ],
        id: "id_example",
        isModularPublishing: true,
        listings: [
          {
            accessInformation: "accessInformation_example",
            assets: [
              {
                description: "description_example",
                fileName: "fileName_example",
                fileSasUri: "fileSasUri_example",
                friendlyName: "friendlyName_example",
                id: "id_example",
                order: 1,
                publisherDefinedSasUri: "publisherDefinedSasUri_example",
                resourceType: "ListingAsset",
                state: "PendingUpload",
                type: "type_example",
              },
            ],
            compatibleProducts: [
              "compatibleProducts_example",
            ],
            description: "description_example",
            gettingStartedInstructions: "gettingStartedInstructions_example",
            id: "id_example",
            keywords: [
              "keywords_example",
            ],
            languageCode: "languageCode_example",
            listingContacts: [
              {
                email: "email_example",
                name: "name_example",
                phone: "phone_example",
                type: "CustomerSupport",
                uri: "uri_example",
              },
            ],
            listingUris: [
              {
                displayText: "displayText_example",
                subtype: "subtype_example",
                type: "type_example",
                uri: "uri_example",
              },
            ],
            productDisplayName: "productDisplayName_example",
            publisherName: "publisherName_example",
            resourceType: "AzureListing",
            shortDescription: "shortDescription_example",
            summary: "summary_example",
            title: "title_example",
          },
        ],
        name: "name_example",
        packageConfigurations: [
          {
            azureActiveDirectoryApplicationID: "azureActiveDirectoryApplicationID_example",
            azureActiveDirectoryTenantID: "azureActiveDirectoryTenantID_example",
            connectionWebhook: "connectionWebhook_example",
            id: "id_example",
            landingPageUri: "landingPageUri_example",
            resourceType: "AzureSoftwareAsAServicePackageConfiguration",
          },
        ],
        plans: [
          {
            schema: "schema_example",
            autoActivation: true,
            autoActivationConfiguration: ,
            externalId: "externalId_example",
            id: "id_example",
            lifecycleState: "notAvailable",
            offerPricingType: ,
            plan: "plan_example",
            planName: "planName_example",
            pricing: {
              customMeters: {
                meters: {},
                priceInputOption: "perMarket",
              },
              licenseModel: "byol",
              recurrentPrice: {
                priceInputOption: "perMarket",
                prices: [
                  {
                    billingFrequency: ,
                    billingTerm: {
                      type: "day",
                      value: 3.14,
                    },
                    contractDuration: ,
                    flexibleSchedule: ,
                    paymentOption: {
                      type: "day",
                      value: 3.14,
                    },
                    pricePerPaymentInUsd: 3.14,
                    prices: [
                      {
                        currency: "currency_example",
                        markets: [
                          "markets_example",
                        ],
                        price: 3.14,
                        prices: {},
                      },
                    ],
                    renewalBehavior: "renewToPrivateOffer",
                    renewalBillingFrequency: {
                      type: "day",
                      value: 3.14,
                    },
                    renewalContractDuration: {
                      type: "day",
                      value: 3.14,
                    },
                  },
                ],
                recurrentPriceMode: "flatRate",
                userLimits: {
                  max: 3.14,
                  min: 3.14,
                },
              },
              systemMeterPricing: {
                price: 3.14,
                priceInputOption: "perCore",
                prices: [
                  {
                    currency: "currency_example",
                    markets: [
                      "markets_example",
                    ],
                    price: 3.14,
                    prices: {},
                  },
                ],
              },
            },
            product: "product_example",
            resourceName: "resourceName_example",
            softwareReservation: {
              paymentSchedule: {
                type: "day",
                value: 3.14,
              },
              reservationDuration: {
                type: "day",
                value: 3.14,
              },
              vmPrices: {
                "key": {
                  flexibleSchedule: ,
                  quantity: 3.14,
                  unitPricePerPaymentPeriodInUsd: 3.14,
                },
              },
            },
            subType: "subType_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
            visibility: "visible",
          },
        ],
        properties: [
          {
            additionalCategories: [
              "additionalCategories_example",
            ],
            appVersion: "appVersion_example",
            applicableProducts: [
              "applicableProducts_example",
            ],
            categories: [
              "categories_example",
            ],
            customAmendments: [
              "customAmendments_example",
            ],
            extendedProperties: [
              "extendedProperties_example",
            ],
            globalAmendmentTerms: "globalAmendmentTerms_example",
            hideKeys: [
              "hideKeys_example",
            ],
            id: "id_example",
            industries: [
              "industries_example",
            ],
            leveledCategories: {},
            leveledIndustries: {},
            marketingOnlyChange: true,
            productTags: [
              "productTags_example",
            ],
            resourceType: "resourceType_example",
            submissionVersion: "submissionVersion_example",
            termsOfUse: "termsOfUse_example",
            useEnterpriseContract: true,
          },
        ],
        resourceType: "resourceType_example",
        setup: ,
        submissions: [
          {
            areResourcesReady: true,
            friendlyName: "friendlyName_example",
            id: "id_example",
            pendingUpdateInfo: {
              status: "status_example",
              updateType: "updateType_example",
            },
            publishedTimeInUtc: new Date('1970-01-01T00:00:00.00Z'),
            releaseNumber: 1,
            resourceType: "Submission",
            resources: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            state: "Inprogress",
            subState: "InDraft",
            targets: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            variantResources: [
              {
                resources: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                variantID: "variantID_example",
              },
            ],
          },
        ],
        variants: [
          {
            azureGovernmentCertifications: [
              {
                title: "title_example",
                uri: "uri_example",
                validationResults: [
                  {
                    errorMessage: "errorMessage_example",
                    memberNames: [
                      "memberNames_example",
                    ],
                  },
                ],
              },
            ],
            cloudAvailabilities: [
              "cloudAvailabilities_example",
            ],
            conversionPaths: "conversionPaths_example",
            extendedProperties: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            externalID: "externalID_example",
            featureAvailabilities: [
              {
                customMeters: [
                  {
                    displayName: "displayName_example",
                    id: "id_example",
                    includedBaseQuantities: [
                      {
                        isInfinite: true,
                        quantity: 3.14,
                        recurringUnit: "Monthly",
                      },
                    ],
                    isEnabled: true,
                    priceInUsd: 3.14,
                    uniqueID: "uniqueID_example",
                    unitOfMeasure: "unitOfMeasure_example",
                  },
                ],
                id: "id_example",
                isHidden: true,
                marketStates: [
                  {
                    marketCode: "marketCode_example",
                    state: "Disabled",
                  },
                ],
                markets: [
                  {
                    friendlyName: "friendlyName_example",
                    marketCode: "marketCode_example",
                  },
                ],
                priceSchedules: [
                  {
                    dateTimeRange: {
                      endAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                      startAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                    },
                    friendlyName: "friendlyName_example",
                    isBaseSchedule: true,
                    marketCodes: [
                      "marketCodes_example",
                    ],
                    schedules: [
                      {
                        priceCadence: {
                          type: "Month",
                          value: 1,
                        },
                        pricingModel: "Flat",
                        pricingUnits: [
                          {
                            isUnlimitedUnit: true,
                            lowerUnit: 1,
                            name: "sharedcore",
                            unitType: "unitType_example",
                            upperUnit: 1,
                          },
                        ],
                        retailPrice: {
                          currencyCode: "currencyCode_example",
                          openPrice: 3.14,
                          priceTierID: "priceTierID_example",
                        },
                      },
                    ],
                  },
                ],
                properties: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                resourceType: "resourceType_example",
                subscriptionAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                tenantAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                trial: {
                  dateTimeRange: {
                    endAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                    startAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                  },
                  duration: 1,
                  durationType: "Minute",
                  type: "NoTrial",
                },
                visibility: "Public",
              },
            ],
            friendlyName: "friendlyName_example",
            id: "id_example",
            leadGenID: "leadGenID_example",
            referenceVariantID: "referenceVariantID_example",
            resourceType: "AzureSkuVariant",
            state: "InActive",
            subType: "solution-template",
          },
        ],
      },
      azureProductResource: {
        customerLeads: {
          schema: "schema_example",
          blobLeadConfiguration: {},
          dynamicsLeadConfiguration: {},
          emailLeadConfiguration: {},
          httpsEndpointLeadConfiguration: {},
          id: "id_example",
          leadDestination: "none",
          marketoLeadConfiguration: {},
          product: "product_example",
          resourceName: "resourceName_example",
          salesforceLeadConfiguration: {},
          tableLeadConfiguration: {},
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listing: {
          schema: "schema_example",
          cloudSolutionProviderContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          cloudSolutionProviderMarketingMaterials: "cloudSolutionProviderMarketingMaterials_example",
          description: "description_example",
          engineeringContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          generalLinks: [
            {
              displayText: "displayText_example",
              link: "link_example",
            },
          ],
          gettingStartedInstructions: "gettingStartedInstructions_example",
          gloabalSupportWebsite: "gloabalSupportWebsite_example",
          governmentSupportWebsite: "governmentSupportWebsite_example",
          id: "id_example",
          kind: "azureSaaS",
          languageId: "languageId_example",
          lifecycleState: ,
          privacyPolicyLink: "privacyPolicyLink_example",
          product: "product_example",
          resourceName: "resourceName_example",
          searchKeywords: [
            "searchKeywords_example",
          ],
          searchResultSummary: "searchResultSummary_example",
          shortDescription: "shortDescription_example",
          supportContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          title: "title_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listingAssets: [
          {
            schema: "schema_example",
            description: "description_example",
            displayOrder: 1,
            fileName: "fileName_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            kind: "azure",
            languageId: "languageId_example",
            lifecycleState: ,
            listing: "listing_example",
            product: "product_example",
            resourceName: "resourceName_example",
            type: "azureLogoSmall",
            url: "url_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
          },
        ],
        plans: [
          {
            containerTechnicalConfiguration: {
              schema: "schema_example",
              clusterExtensionType: "clusterExtensionType_example",
              cnabReferences: [
                {
                  digest: "digest_example",
                  registryName: "registryName_example",
                  repositoryName: "repositoryName_example",
                  resourceGroupName: "resourceGroupName_example",
                  subscriptionID: "subscriptionID_example",
                  tag: "tag_example",
                  tenantID: "tenantID_example",
                },
              ],
              id: "id_example",
              payloadType: "payloadType_example",
              plan: "plan_example",
              product: "product_example",
            },
            plan: {
              schema: "schema_example",
              alias: "alias_example",
              azureGovernmentCertifications: [
                {
                  link: "link_example",
                  name: "name_example",
                },
              ],
              azureRegions: [
                "azureRegions_example",
              ],
              deprecationSchedule: {
                schema: "schema_example",
                alternative: {
                  plan: {},
                  product: {},
                },
                date: "date_example",
                dateOffset: "dateOffset_example",
                reason: "criticalSecurityIssue",
              },
              displayRank: 1,
              id: "id_example",
              identity: {
                externalId: "externalId_example",
              },
              lifecycleState: "notAvailable",
              product: "product_example",
              resourceName: "resourceName_example",
              subtype: "managedApplication",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            planListing: {
              schema: "schema_example",
              description: "description_example",
              id: "id_example",
              kind: "azureVM-plan",
              languageId: "languageId_example",
              lifecycleState: "notAvailable",
              name: "name_example",
              plan: "plan_example",
              product: "product_example",
              resourceName: "resourceName_example",
              summary: "summary_example",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            priceAndAvailabilityPlan: {
              schema: "schema_example",
              audience: "public",
              billingTag: "billingTag_example",
              id: "id_example",
              markets: [
                "markets_example",
              ],
              meterDefine: "meterDefine_example",
              plan: "plan_example",
              pricing: {
                corePricing: {
                  price: 3.14,
                  priceInputOption: "free",
                  pricePerCore: 3.14,
                  pricePerCoreSize: {},
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
                customMeters: {
                  meters: {
                    "key": {
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      includedQuantities: [
                        {
                          billingTerm: {
                            type: "day",
                            value: 3.14,
                          },
                          contractDuration: {
                            type: "day",
                            value: 3.14,
                          },
                          isInfinite: true,
                          quantity: 3.14,
                        },
                      ],
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                    },
                  },
                  priceInputOption: "perMarket",
                },
                licenseModel: "byol",
                recurrentPrice: {
                  priceInputOption: "perMarket",
                  prices: [
                    {
                      billingFrequency: ,
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      contractDuration: ,
                      flexibleSchedule: ,
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                      renewalBehavior: "renewToPrivateOffer",
                      renewalBillingFrequency: {
                        type: "day",
                        value: 3.14,
                      },
                      renewalContractDuration: {
                        type: "day",
                        value: 3.14,
                      },
                    },
                  ],
                  recurrentPriceMode: "flatRate",
                  userLimits: {
                    max: 3.14,
                    min: 3.14,
                  },
                },
                systemMeterPricing: {
                  price: 3.14,
                  priceInputOption: "perCore",
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
              },
              privateAudiences: [
                {
                  id: "id_example",
                  label: "label_example",
                  type: "none",
                },
              ],
              product: "product_example",
              resourceName: "resourceName_example",
              softwareReservation: [
                {
                  percentageSave: 3.14,
                  term: 3.14,
                  type: "month",
                },
              ],
              trial: {
                type: "day",
                value: 3.14,
              },
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
              visibility: "visible",
            },
            vmTechnicalConfiguration: {
              schema: "schema_example",
              id: "id_example",
              plan: "plan_example",
              product: "product_example",
              skus: [
                {
                  imageType: "imageType_example",
                  securityType: [
                    "securityType_example",
                  ],
                  skuId: "skuId_example",
                },
              ],
            },
          },
        ],
        priceAndAvailabilityCustomMeter: {
          schema: "schema_example",
          customMeters: {
            "key": {
              displayName: "displayName_example",
              price: 3.14,
              unitOfMeasure: "unitOfMeasure_example",
            },
          },
          id: "id_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        priceAndAvailabilityOffer: {
          schema: "schema_example",
          id: "id_example",
          previewAudiences: [
            {
              id: "id_example",
              label: "label_example",
              type: "none",
            },
          ],
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        product: {
          schema: "schema_example",
          alias: "alias_example",
          id: "id_example",
          identity: {
            externalId: "externalId_example",
          },
          lifecycleState: "notAvailable",
          productGroup: "productGroup_example",
          resourceName: "resourceName_example",
          type: "azureApplication",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        property: {
          schema: "schema_example",
          appVersion: "appVersion_example",
          categories: {
            "key": [
              "key_example",
            ],
          },
          cloudIndustries: {
            "key": [
              "key_example",
            ],
          },
          customAmendments: [
            {
              tenants: {
                manualEntries: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
              },
              terms: "terms_example",
            },
          ],
          id: "id_example",
          industries: {
            "key": [
              "key_example",
            ],
          },
          kind: "azureSaaS",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          standardContractAmendment: "standardContractAmendment_example",
          termsConditions: "custom",
          termsOfUse: "termsOfUse_example",
          termsOfUseUrl: "termsOfUseUrl_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        reseller: {
          schema: "schema_example",
          audiences: [
            {
              description: "description_example",
              resourceId: "resourceId_example",
              type: "subscription",
            },
          ],
          id: "id_example",
          product: "product_example",
          resellerChannelState: "resellerChannelState_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        setup: {
          schema: "schema_example",
          accessUrl: "accessUrl_example",
          callToAction: "free",
          id: "id_example",
          product: "product_example",
          requireLicenseForInstall: true,
          resourceName: "resourceName_example",
          sellThroughMicrosoft: true,
          useMicrosoftLicenseManagementService: true,
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        submission: {
          schema: "schema_example",
          created: "created_example",
          deprecationSchedule: {
            schema: "schema_example",
            alternative: {
              plan: {},
              product: {},
            },
            date: "date_example",
            dateOffset: "dateOffset_example",
            reason: "criticalSecurityIssue",
          },
          id: "id_example",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          result: "succeeded",
          status: "notStarted",
          target: {
            targetId: "targetId_example",
            targetType: "flight",
          },
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        technicalConfiguration: {
          schema: "schema_example",
          azureAdAppId: "azureAdAppId_example",
          azureAdTenantId: "azureAdTenantId_example",
          connectionWebhook: "connectionWebhook_example",
          id: "id_example",
          landingPageUrl: "landingPageUrl_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
      },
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
      companyID: "companyID_example",
      currency: "currency_example",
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
      eulaType: ,
      eulaUrl: "eulaUrl_example",
      gcpProduct: {
        createTime: new Date('1970-01-01T00:00:00.00Z'),
        derivedDiscoveryState: {
          accessState: "ALLUSERS_ACCESSIBLE",
          searchState: "ADMIN_OVERRIDE_UNSEARCHABLE",
        },
        id: "id_example",
        lastPublishTime: new Date('1970-01-01T00:00:00.00Z'),
        listingSpec: {
          externalAccountSpec: {
            loginUri: "loginUri_example",
            signupUri: "signupUri_example",
            singleSignOnUri: "singleSignOnUri_example",
          },
          listingType: "BillingIntegratedManagedService",
          marketingSpec: {
            description: "description_example",
            displayNames: [
              "displayNames_example",
            ],
            documentationSpecs: [
              {
                description: "description_example",
                title: "title_example",
                uri: "uri_example",
              },
            ],
            eulaUrl: "eulaUrl_example",
            externalLicenseSpecs: [
              {
                description: "description_example",
                uri: "uri_example",
              },
            ],
            externalMarketingUrl: "externalMarketingUrl_example",
            icon: "icon_example",
            searchCategories: [
              "searchCategories_example",
            ],
            searchDescription: "searchDescription_example",
            searchKeywords: [
              "searchKeywords_example",
            ],
            signupUri: "signupUri_example",
            supportSpec: {
              description: "description_example",
              email: "email_example",
              uri: "uri_example",
            },
            tagLine: "tagLine_example",
            title: "title_example",
          },
          purchaseSpec: {
            features: [
              {
                description: "description_example",
                name: "name_example",
                title: "title_example",
              },
            ],
            metrics: [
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
            purchaseOptionSpecs: [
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
          },
          termsSpec: {
            eulaUri: "eulaUri_example",
            inlineEula: {},
            standardEula: {},
          },
        },
        marketplace: "marketplaces/google-cloud",
        name: "name_example",
        revisionCreateTime: new Date('1970-01-01T00:00:00.00Z'),
        revisionId: "revisionId_example",
        service: "service_example",
        serviceConfig: {
          billing: {
            metrics: [
              "metrics_example",
            ],
          },
          metrics: [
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
          name: "name_example",
          producerProjectId: "producerProjectId_example",
          title: "title_example",
        },
        standardOffers: [
          {
            effectiveTime: new Date('1970-01-01T00:00:00.00Z'),
            expireTime: new Date('1970-01-01T00:00:00.00Z'),
            name: "name_example",
            serviceLevel: "serviceLevel_example",
            title: "title_example",
          },
        ],
        validationSummary: ,
      },
      oracleProduct: {
        headline: "headline_example",
        iconURL: "iconURL_example",
        keywords: "keywords_example",
        lifecycleState: "lifecycleState_example",
        listingID: "listingID_example",
        listingRevisionID: "listingRevisionID_example",
        listingRevisionStatus: "listingRevisionStatus_example",
        listingType: "listingType_example",
        longDescription: "longDescription_example",
        name: "name_example",
        packageType: "packageType_example",
        pricingPlans: [
          {
            billingFrequency: "billingFrequency_example",
            description: "description_example",
            dimensions: [
              {
                billingFrequency: "billingFrequency_example",
                description: "description_example",
                includedQuantity: 3.14,
                metricType: "metricType_example",
                name: "name_example",
                rates: [
                  {
                    currency: "currency_example",
                    rate: 3.14,
                  },
                ],
              },
            ],
            name: "name_example",
            planDuration: "planDuration_example",
            planType: "planType_example",
            rates: [
              {
                currency: "currency_example",
                rate: 3.14,
              },
            ],
          },
        ],
        pricingType: "pricingType_example",
        shortDescription: "shortDescription_example",
        supportContacts: [
          {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            subject: "subject_example",
          },
        ],
        supportLinks: [
          {
            name: "name_example",
            url: "url_example",
          },
        ],
        tagline: "tagline_example",
        usageInformation: "usageInformation_example",
        version: ,
      },
      pendingSubmission: ,
      refundCancellationPolicy: "refundCancellationPolicy_example",
      sellerNotes: "sellerNotes_example",
      snowflakeProduct: {
        additionalRegions: "additionalRegions_example",
        applicationPackageName: "applicationPackageName_example",
        attachedShare: "attachedShare_example",
        autofulfillment: true,
        comment: "comment_example",
        createdOn: new Date('1970-01-01T00:00:00.00Z'),
        customizedContactInfo: "customizedContactInfo_example",
        defaultPricingPlan: {
          allowEarlyAccess: true,
          baseFee: 3.14,
          billingDuration: 1,
          currency: "currency_example",
          freeUnitKind: "freeUnitKind_example",
          freeUnits: 3.14,
          installmentSchedule: {
            defaultInstallmentAmount: 3.14,
            installmentDuration: 3.14,
            overriddenInstallments: [
              {
                installmentAmount: 3.14,
                installmentNumber: 3.14,
              },
            ],
          },
          isAutoRenewable: true,
          maxFee: 3.14,
          paymentType: "paymentType_example",
          trialUsageLimit: 3.14,
          trialUsageUnit: "trialUsageUnit_example",
          type: "type_example",
          usageUnitKind: "usageUnitKind_example",
          usageUnitPrice: 3.14,
        },
        detailedTargetAccounts: [
          {
            accountIdentifier: "accountIdentifier_example",
            companyName: "companyName_example",
          },
        ],
        distribution: "distribution_example",
        evaluationPlan: "evaluationPlan_example",
        firstPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        flags: "flags_example",
        fulfillmentType: "fulfillmentType_example",
        globalName: "globalName_example",
        isMountlessQueryable: true,
        lastApprovedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastSubmittedOn: new Date('1970-01-01T00:00:00.00Z'),
        listingType: "listingType_example",
        metadata: {
          areTermsProvidedOffline: true,
          businessNeeds: {},
          description: "description_example",
          hasFreeSampleData: true,
          isWithStandardTerms: true,
          paidAttributes: {},
          share: "share_example",
          title: "title_example",
          usage: {},
        },
        monetizationVersion: "monetizationVersion_example",
        name: "name_example",
        pricingPlans: [
          {
            baseFee: 3.14,
            billingDurationMonths: "0",
            comment: "comment_example",
            contractDurationMonths: "0",
            contractType: "contractType_example",
            currency: "currency_example",
            displayName: "displayName_example",
            metadata: {
              "key": "key_example",
            },
            name: "name_example",
            pricingModel: "pricingModel_example",
            salesMotion: "salesMotion_example",
            state: "state_example",
            updatedOn: new Date('1970-01-01T00:00:00.00Z'),
            usageDetails: {
              freeUnitKind: "freeUnitKind_example",
              freeUnits: 3.14,
              maxFee: 3.14,
              providerUsageCharges: [
                {
                  description: "description_example",
                  name: "name_example",
                  pricePerUnit: 3.14,
                  unit: "unit_example",
                },
              ],
              usageUnitKind: "usageUnitKind_example",
              usageUnitPrice: 3.14,
            },
            visibility: "visibility_example",
          },
        ],
        _private: true,
        productTypes: [
          {
            isAddon: true,
            type: "type_example",
          },
        ],
        profileName: "profileName_example",
        publishOnApproval: true,
        regions: "regions_example",
        rejectedOn: new Date('1970-01-01T00:00:00.00Z'),
        rejectedReason: "rejectedReason_example",
        replicationSchedule: "replicationSchedule_example",
        retiredOn: new Date('1970-01-01T00:00:00.00Z'),
        scheduledDropTime: new Date('1970-01-01T00:00:00.00Z'),
        shareType: "shareType_example",
        state: "state_example",
        targetAccounts: "targetAccounts_example",
        trialDetails: {
          description: "description_example",
          trialTimeLimit: 3.14,
          trialType: "trialType_example",
        },
        unpublishedByAdminReason: "unpublishedByAdminReason_example",
        updatedOn: new Date('1970-01-01T00:00:00.00Z'),
      },
      stripeProduct: {
        active: true,
        created: 1,
        description: "description_example",
        id: "id_example",
        images: [
          "images_example",
        ],
        livemode: true,
        marketingFeatures: [
          {
            name: "name_example",
          },
        ],
        metadata: {
          "key": "key_example",
        },
        name: "name_example",
        object: "object_example",
        packageDimensions: ,
        shippable: true,
        statementDescriptor: "statementDescriptor_example",
        taxCode: {},
        unitLabel: "unitLabel_example",
        updated: 1,
        url: "url_example",
      },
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
    organizationID: "organizationID_example",
    partner: "",
    partnerID: "partnerID_example",
    productType: "UNKNOWN",
    sellerID: "sellerID_example",
    service: "DEFAULT",
    status: "status_example",
  },
};

const data = await apiInstance.createProduct(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadProduct**| the product to create |
 **orgId** | [**string**] | Organization ID | defaults to undefined


### Return type

**WorkloadProduct**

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

# **deleteProduct**
> string deleteProduct()

The product is soft deleted (marked as DELETED status) in Suger service. only the products with non PUBLIC status are allowed to be deleted.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiDeleteProductRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiDeleteProductRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
};

const data = await apiInstance.deleteProduct(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined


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
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **getProduct**
> WorkloadProduct getProduct()

get product by product id

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiGetProductRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiGetProductRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
    // Response format: \'lite\' or \'full\' (default: full). \'lite\' drops Info.Dimensions, which can be several MB for an aggregator-shaped product (e.g. a bundle with thousands of GCP metering dimensions). It also skips the optional AWS publish lookup. Full Limited AWS SaaS responses enrich info.pendingSubmission using a 1-minute cache and a 30-second lookup deadline; lookup failures omit this optional metadata. (optional)
  view: "view_example",
};

const data = await apiInstance.getProduct(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined
 **view** | [**string**] | Response format: \&#39;lite\&#39; or \&#39;full\&#39; (default: full). \&#39;lite\&#39; drops Info.Dimensions, which can be several MB for an aggregator-shaped product (e.g. a bundle with thousands of GCP metering dimensions). It also skips the optional AWS publish lookup. Full Limited AWS SaaS responses enrich info.pendingSubmission using a 1-minute cache and a 30-second lookup deadline; lookup failures omit this optional metadata. | (optional) defaults to undefined


### Return type

**WorkloadProduct**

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
**404** | Not found error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listProductMeteringDimensions**
> Array<MeteringDimension> listProductMeteringDimensions()

list all metering dimensions of the given product

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiListProductMeteringDimensionsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiListProductMeteringDimensionsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
};

const data = await apiInstance.listProductMeteringDimensions(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined


### Return type

**Array<MeteringDimension>**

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
**404** | Not found error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listProducts**
> Array<WorkloadProduct> listProducts()

List products under the given organization. NOTE: limit defaults to 100 (max 1000) — always pass one, and a single call returns at most one page, never the whole catalogue. Use QueryProducts when you need to select fields, sort, or filter: this endpoint returns whole records in no particular order.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiListProductsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiListProductsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Filter by partner (optional)
  partner: "AWS",
    // List pagination size, default 100, max value is 1000 (optional)
  limit: 1,
    // List pagination offset, default 0 (optional)
  offset: 1,
    // Response format: \'lite\' or \'full\' (default: full). \'lite\' excludes info/metaInfo fields. (optional)
  view: "view_example",
    // Enable product filtering for create offer purpose (optional)
  forCreateOffer: true,
    // Salesforce Opportunity ID for product filtering (used with forCreateOffer=true) (optional)
  salesforceOpportunityId: "salesforceOpportunityId_example",
    // Salesforce Quote ID for product filtering (used with forCreateOffer=true) (optional)
  salesforceQuoteId: "salesforceQuoteId_example",
    // HubSpot Deal ID for product filtering (used with forCreateOffer=true) (optional)
  hubspotDealId: "hubspotDealId_example",
    // Microsoft Dynamics 365 Opportunity GUID for product filtering (used with forCreateOffer=true) (optional)
  dynamics365OpportunityId: "dynamics365OpportunityId_example",
    // Admin only, with forCreateOffer=true: preview this unsaved List Products Filter script; the saved one is not used for this request. Preview does not fall back: a script that matches nothing returns [] and a script that throws or sets a non-string-array productIds returns 400 with the JavaScript error. The URL-encoded script must fit the 16 KB request-line-plus-headers limit. (optional)
  listProductFilterScript: "listProductFilterScript_example",
};

const data = await apiInstance.listProducts(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **partner** | [**&#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;STRIPE&#39;**]**Array<&#39;AWS&#39; &#124; &#39;AZURE&#39; &#124; &#39;GCP&#39; &#124; &#39;STRIPE&#39;>** | Filter by partner | (optional) defaults to undefined
 **limit** | [**number**] | List pagination size, default 100, max value is 1000 | (optional) defaults to undefined
 **offset** | [**number**] | List pagination offset, default 0 | (optional) defaults to undefined
 **view** | [**string**] | Response format: \&#39;lite\&#39; or \&#39;full\&#39; (default: full). \&#39;lite\&#39; excludes info/metaInfo fields. | (optional) defaults to undefined
 **forCreateOffer** | [**boolean**] | Enable product filtering for create offer purpose | (optional) defaults to undefined
 **salesforceOpportunityId** | [**string**] | Salesforce Opportunity ID for product filtering (used with forCreateOffer&#x3D;true) | (optional) defaults to undefined
 **salesforceQuoteId** | [**string**] | Salesforce Quote ID for product filtering (used with forCreateOffer&#x3D;true) | (optional) defaults to undefined
 **hubspotDealId** | [**string**] | HubSpot Deal ID for product filtering (used with forCreateOffer&#x3D;true) | (optional) defaults to undefined
 **dynamics365OpportunityId** | [**string**] | Microsoft Dynamics 365 Opportunity GUID for product filtering (used with forCreateOffer&#x3D;true) | (optional) defaults to undefined
 **listProductFilterScript** | [**string**] | Admin only, with forCreateOffer&#x3D;true: preview this unsaved List Products Filter script; the saved one is not used for this request. Preview does not fall back: a script that matches nothing returns [] and a script that throws or sets a non-string-array productIds returns 400 with the JavaScript error. The URL-encoded script must fit the 16 KB request-line-plus-headers limit. | (optional) defaults to undefined


### Return type

**Array<WorkloadProduct>**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad request error, or the JavaScript error of a listProductFilterScript preview |  -  |
**401** | listProductFilterScript requires the org ADMIN role |  -  |
**429** | Too many concurrent listProductFilterScript previews |  -  |
**500** | Internal server error |  -  |
**503** | The script engine is saturated; retry the listProductFilterScript preview |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **listProductsByPartner**
> Array<WorkloadProduct> listProductsByPartner()

List all products under the given organization and cloud partner. Returns every matching product with every field and takes NO pagination. Use QueryProducts with q=(= partner \"AZURE\") and page_size — the partner filter is the only thing this endpoint adds, and q expresses it with a limit.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiListProductsByPartnerRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiListProductsByPartnerRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Cloud Partner
  partner: "AWS",
};

const data = await apiInstance.listProductsByPartner(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **partner** | [**&#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39;**]**Array<&#39;AWS&#39; &#124; &#39;AZURE&#39; &#124; &#39;GCP&#39;>** | Cloud Partner | defaults to undefined


### Return type

**Array<WorkloadProduct>**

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

# **publishProduct**
> WorkloadProduct publishProduct(data)

publish the given product to the public status in the marketplace

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiPublishProductRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiPublishProductRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
    // the product to publish
  data: {
    createdBy: "createdBy_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    externalID: "externalID_example",
    fulfillmentUrl: "fulfillmentUrl_example",
    id: "id_example",
    info: {
      alibabaProduct: {
        auditFailMsg: "auditFailMsg_example",
        auditStatus: "auditStatus_example",
        auditTime: 1,
        code: "code_example",
        description: "description_example",
        frontCategoryId: 1,
        gmtCreated: 1,
        gmtModified: 1,
        name: "name_example",
        picUrl: "picUrl_example",
        productExtras: {
          productExtra: [
            {
              key: "key_example",
              label: "label_example",
              order: 1,
              type: "type_example",
              values: {},
            },
          ],
        },
        productSkus: {
          productSku: [
            {
              chargeType: "chargeType_example",
              code: "code_example",
              constraints: "constraints_example",
              hidden: true,
              modules: {
                module: [
                  {
                    code: "code_example",
                    id: "id_example",
                    name: "name_example",
                    properties: {
                      property: [
                        {
                          displayUnit: "displayUnit_example",
                          key: "key_example",
                          name: "name_example",
                          propertyValues: {
                            propertyValue: [
                              {
                                displayName: "displayName_example",
                                max: "max_example",
                                min: "min_example",
                                remark: "remark_example",
                                step: "step_example",
                                type: "type_example",
                                value: "value_example",
                              },
                            ],
                          },
                          showType: "showType_example",
                        },
                      ],
                    },
                  },
                ],
              },
              name: "name_example",
              orderPeriods: {
                orderPeriod: [
                  {
                    name: "name_example",
                    periodType: "periodType_example",
                  },
                ],
              },
            },
          ],
        },
        requestId: "requestId_example",
        score: 3.14,
        shopInfo: {
          emails: "emails_example",
          id: 1,
          name: "name_example",
          telephones: {
            telephone: [
              "telephone_example",
            ],
          },
          wangWangs: {
            wangWang: [
              {
                remark: "remark_example",
                userName: "userName_example",
              },
            ],
          },
        },
        shortDescription: "shortDescription_example",
        status: "status_example",
        supplierPk: 1,
        type: "type_example",
        useCount: 1,
      },
      attributes: {
        "key": "key_example",
      },
      awsAmiProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsContainerProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsMachineLearningProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsProfessionalServicesProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsPurchaseConstraints: {
        multipleDimensionSelection: ,
        quantityConfiguration: ,
      },
      awsSaasProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsServiceIntegratedProduct: ,
      awsSnsSubscriptions: [
        {
          endpoint: "endpoint_example",
          protocol: "protocol_example",
          status: "UNKNOWN",
          subscriptionArn: "subscriptionArn_example",
          topicArn: "topicArn_example",
        },
      ],
      azureProduct: {
        availabilities: [
          {
            emailAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            enterpriseLicensing: "enterpriseLicensing_example",
            id: "id_example",
            resourceType: "resourceType_example",
            subscriptionAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            visibility: "visibility_example",
          },
        ],
        branches: [
          {
            currentDraftInstanceID: "currentDraftInstanceID_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            module: "module_example",
            resourceType: "resourceType_example",
            type: "type_example",
            variantID: "variantID_example",
          },
        ],
        externalIDs: [
          {
            type: "type_example",
            value: "value_example",
          },
        ],
        id: "id_example",
        isModularPublishing: true,
        listings: [
          {
            accessInformation: "accessInformation_example",
            assets: [
              {
                description: "description_example",
                fileName: "fileName_example",
                fileSasUri: "fileSasUri_example",
                friendlyName: "friendlyName_example",
                id: "id_example",
                order: 1,
                publisherDefinedSasUri: "publisherDefinedSasUri_example",
                resourceType: "ListingAsset",
                state: "PendingUpload",
                type: "type_example",
              },
            ],
            compatibleProducts: [
              "compatibleProducts_example",
            ],
            description: "description_example",
            gettingStartedInstructions: "gettingStartedInstructions_example",
            id: "id_example",
            keywords: [
              "keywords_example",
            ],
            languageCode: "languageCode_example",
            listingContacts: [
              {
                email: "email_example",
                name: "name_example",
                phone: "phone_example",
                type: "CustomerSupport",
                uri: "uri_example",
              },
            ],
            listingUris: [
              {
                displayText: "displayText_example",
                subtype: "subtype_example",
                type: "type_example",
                uri: "uri_example",
              },
            ],
            productDisplayName: "productDisplayName_example",
            publisherName: "publisherName_example",
            resourceType: "AzureListing",
            shortDescription: "shortDescription_example",
            summary: "summary_example",
            title: "title_example",
          },
        ],
        name: "name_example",
        packageConfigurations: [
          {
            azureActiveDirectoryApplicationID: "azureActiveDirectoryApplicationID_example",
            azureActiveDirectoryTenantID: "azureActiveDirectoryTenantID_example",
            connectionWebhook: "connectionWebhook_example",
            id: "id_example",
            landingPageUri: "landingPageUri_example",
            resourceType: "AzureSoftwareAsAServicePackageConfiguration",
          },
        ],
        plans: [
          {
            schema: "schema_example",
            autoActivation: true,
            autoActivationConfiguration: ,
            externalId: "externalId_example",
            id: "id_example",
            lifecycleState: "notAvailable",
            offerPricingType: ,
            plan: "plan_example",
            planName: "planName_example",
            pricing: {
              customMeters: {
                meters: {},
                priceInputOption: "perMarket",
              },
              licenseModel: "byol",
              recurrentPrice: {
                priceInputOption: "perMarket",
                prices: [
                  {
                    billingFrequency: ,
                    billingTerm: {
                      type: "day",
                      value: 3.14,
                    },
                    contractDuration: ,
                    flexibleSchedule: ,
                    paymentOption: {
                      type: "day",
                      value: 3.14,
                    },
                    pricePerPaymentInUsd: 3.14,
                    prices: [
                      {
                        currency: "currency_example",
                        markets: [
                          "markets_example",
                        ],
                        price: 3.14,
                        prices: {},
                      },
                    ],
                    renewalBehavior: "renewToPrivateOffer",
                    renewalBillingFrequency: {
                      type: "day",
                      value: 3.14,
                    },
                    renewalContractDuration: {
                      type: "day",
                      value: 3.14,
                    },
                  },
                ],
                recurrentPriceMode: "flatRate",
                userLimits: {
                  max: 3.14,
                  min: 3.14,
                },
              },
              systemMeterPricing: {
                price: 3.14,
                priceInputOption: "perCore",
                prices: [
                  {
                    currency: "currency_example",
                    markets: [
                      "markets_example",
                    ],
                    price: 3.14,
                    prices: {},
                  },
                ],
              },
            },
            product: "product_example",
            resourceName: "resourceName_example",
            softwareReservation: {
              paymentSchedule: {
                type: "day",
                value: 3.14,
              },
              reservationDuration: {
                type: "day",
                value: 3.14,
              },
              vmPrices: {
                "key": {
                  flexibleSchedule: ,
                  quantity: 3.14,
                  unitPricePerPaymentPeriodInUsd: 3.14,
                },
              },
            },
            subType: "subType_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
            visibility: "visible",
          },
        ],
        properties: [
          {
            additionalCategories: [
              "additionalCategories_example",
            ],
            appVersion: "appVersion_example",
            applicableProducts: [
              "applicableProducts_example",
            ],
            categories: [
              "categories_example",
            ],
            customAmendments: [
              "customAmendments_example",
            ],
            extendedProperties: [
              "extendedProperties_example",
            ],
            globalAmendmentTerms: "globalAmendmentTerms_example",
            hideKeys: [
              "hideKeys_example",
            ],
            id: "id_example",
            industries: [
              "industries_example",
            ],
            leveledCategories: {},
            leveledIndustries: {},
            marketingOnlyChange: true,
            productTags: [
              "productTags_example",
            ],
            resourceType: "resourceType_example",
            submissionVersion: "submissionVersion_example",
            termsOfUse: "termsOfUse_example",
            useEnterpriseContract: true,
          },
        ],
        resourceType: "resourceType_example",
        setup: ,
        submissions: [
          {
            areResourcesReady: true,
            friendlyName: "friendlyName_example",
            id: "id_example",
            pendingUpdateInfo: {
              status: "status_example",
              updateType: "updateType_example",
            },
            publishedTimeInUtc: new Date('1970-01-01T00:00:00.00Z'),
            releaseNumber: 1,
            resourceType: "Submission",
            resources: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            state: "Inprogress",
            subState: "InDraft",
            targets: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            variantResources: [
              {
                resources: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                variantID: "variantID_example",
              },
            ],
          },
        ],
        variants: [
          {
            azureGovernmentCertifications: [
              {
                title: "title_example",
                uri: "uri_example",
                validationResults: [
                  {
                    errorMessage: "errorMessage_example",
                    memberNames: [
                      "memberNames_example",
                    ],
                  },
                ],
              },
            ],
            cloudAvailabilities: [
              "cloudAvailabilities_example",
            ],
            conversionPaths: "conversionPaths_example",
            extendedProperties: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            externalID: "externalID_example",
            featureAvailabilities: [
              {
                customMeters: [
                  {
                    displayName: "displayName_example",
                    id: "id_example",
                    includedBaseQuantities: [
                      {
                        isInfinite: true,
                        quantity: 3.14,
                        recurringUnit: "Monthly",
                      },
                    ],
                    isEnabled: true,
                    priceInUsd: 3.14,
                    uniqueID: "uniqueID_example",
                    unitOfMeasure: "unitOfMeasure_example",
                  },
                ],
                id: "id_example",
                isHidden: true,
                marketStates: [
                  {
                    marketCode: "marketCode_example",
                    state: "Disabled",
                  },
                ],
                markets: [
                  {
                    friendlyName: "friendlyName_example",
                    marketCode: "marketCode_example",
                  },
                ],
                priceSchedules: [
                  {
                    dateTimeRange: {
                      endAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                      startAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                    },
                    friendlyName: "friendlyName_example",
                    isBaseSchedule: true,
                    marketCodes: [
                      "marketCodes_example",
                    ],
                    schedules: [
                      {
                        priceCadence: {
                          type: "Month",
                          value: 1,
                        },
                        pricingModel: "Flat",
                        pricingUnits: [
                          {
                            isUnlimitedUnit: true,
                            lowerUnit: 1,
                            name: "sharedcore",
                            unitType: "unitType_example",
                            upperUnit: 1,
                          },
                        ],
                        retailPrice: {
                          currencyCode: "currencyCode_example",
                          openPrice: 3.14,
                          priceTierID: "priceTierID_example",
                        },
                      },
                    ],
                  },
                ],
                properties: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                resourceType: "resourceType_example",
                subscriptionAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                tenantAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                trial: {
                  dateTimeRange: {
                    endAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                    startAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                  },
                  duration: 1,
                  durationType: "Minute",
                  type: "NoTrial",
                },
                visibility: "Public",
              },
            ],
            friendlyName: "friendlyName_example",
            id: "id_example",
            leadGenID: "leadGenID_example",
            referenceVariantID: "referenceVariantID_example",
            resourceType: "AzureSkuVariant",
            state: "InActive",
            subType: "solution-template",
          },
        ],
      },
      azureProductResource: {
        customerLeads: {
          schema: "schema_example",
          blobLeadConfiguration: {},
          dynamicsLeadConfiguration: {},
          emailLeadConfiguration: {},
          httpsEndpointLeadConfiguration: {},
          id: "id_example",
          leadDestination: "none",
          marketoLeadConfiguration: {},
          product: "product_example",
          resourceName: "resourceName_example",
          salesforceLeadConfiguration: {},
          tableLeadConfiguration: {},
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listing: {
          schema: "schema_example",
          cloudSolutionProviderContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          cloudSolutionProviderMarketingMaterials: "cloudSolutionProviderMarketingMaterials_example",
          description: "description_example",
          engineeringContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          generalLinks: [
            {
              displayText: "displayText_example",
              link: "link_example",
            },
          ],
          gettingStartedInstructions: "gettingStartedInstructions_example",
          gloabalSupportWebsite: "gloabalSupportWebsite_example",
          governmentSupportWebsite: "governmentSupportWebsite_example",
          id: "id_example",
          kind: "azureSaaS",
          languageId: "languageId_example",
          lifecycleState: ,
          privacyPolicyLink: "privacyPolicyLink_example",
          product: "product_example",
          resourceName: "resourceName_example",
          searchKeywords: [
            "searchKeywords_example",
          ],
          searchResultSummary: "searchResultSummary_example",
          shortDescription: "shortDescription_example",
          supportContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          title: "title_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listingAssets: [
          {
            schema: "schema_example",
            description: "description_example",
            displayOrder: 1,
            fileName: "fileName_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            kind: "azure",
            languageId: "languageId_example",
            lifecycleState: ,
            listing: "listing_example",
            product: "product_example",
            resourceName: "resourceName_example",
            type: "azureLogoSmall",
            url: "url_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
          },
        ],
        plans: [
          {
            containerTechnicalConfiguration: {
              schema: "schema_example",
              clusterExtensionType: "clusterExtensionType_example",
              cnabReferences: [
                {
                  digest: "digest_example",
                  registryName: "registryName_example",
                  repositoryName: "repositoryName_example",
                  resourceGroupName: "resourceGroupName_example",
                  subscriptionID: "subscriptionID_example",
                  tag: "tag_example",
                  tenantID: "tenantID_example",
                },
              ],
              id: "id_example",
              payloadType: "payloadType_example",
              plan: "plan_example",
              product: "product_example",
            },
            plan: {
              schema: "schema_example",
              alias: "alias_example",
              azureGovernmentCertifications: [
                {
                  link: "link_example",
                  name: "name_example",
                },
              ],
              azureRegions: [
                "azureRegions_example",
              ],
              deprecationSchedule: {
                schema: "schema_example",
                alternative: {
                  plan: {},
                  product: {},
                },
                date: "date_example",
                dateOffset: "dateOffset_example",
                reason: "criticalSecurityIssue",
              },
              displayRank: 1,
              id: "id_example",
              identity: {
                externalId: "externalId_example",
              },
              lifecycleState: "notAvailable",
              product: "product_example",
              resourceName: "resourceName_example",
              subtype: "managedApplication",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            planListing: {
              schema: "schema_example",
              description: "description_example",
              id: "id_example",
              kind: "azureVM-plan",
              languageId: "languageId_example",
              lifecycleState: "notAvailable",
              name: "name_example",
              plan: "plan_example",
              product: "product_example",
              resourceName: "resourceName_example",
              summary: "summary_example",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            priceAndAvailabilityPlan: {
              schema: "schema_example",
              audience: "public",
              billingTag: "billingTag_example",
              id: "id_example",
              markets: [
                "markets_example",
              ],
              meterDefine: "meterDefine_example",
              plan: "plan_example",
              pricing: {
                corePricing: {
                  price: 3.14,
                  priceInputOption: "free",
                  pricePerCore: 3.14,
                  pricePerCoreSize: {},
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
                customMeters: {
                  meters: {
                    "key": {
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      includedQuantities: [
                        {
                          billingTerm: {
                            type: "day",
                            value: 3.14,
                          },
                          contractDuration: {
                            type: "day",
                            value: 3.14,
                          },
                          isInfinite: true,
                          quantity: 3.14,
                        },
                      ],
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                    },
                  },
                  priceInputOption: "perMarket",
                },
                licenseModel: "byol",
                recurrentPrice: {
                  priceInputOption: "perMarket",
                  prices: [
                    {
                      billingFrequency: ,
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      contractDuration: ,
                      flexibleSchedule: ,
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                      renewalBehavior: "renewToPrivateOffer",
                      renewalBillingFrequency: {
                        type: "day",
                        value: 3.14,
                      },
                      renewalContractDuration: {
                        type: "day",
                        value: 3.14,
                      },
                    },
                  ],
                  recurrentPriceMode: "flatRate",
                  userLimits: {
                    max: 3.14,
                    min: 3.14,
                  },
                },
                systemMeterPricing: {
                  price: 3.14,
                  priceInputOption: "perCore",
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
              },
              privateAudiences: [
                {
                  id: "id_example",
                  label: "label_example",
                  type: "none",
                },
              ],
              product: "product_example",
              resourceName: "resourceName_example",
              softwareReservation: [
                {
                  percentageSave: 3.14,
                  term: 3.14,
                  type: "month",
                },
              ],
              trial: {
                type: "day",
                value: 3.14,
              },
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
              visibility: "visible",
            },
            vmTechnicalConfiguration: {
              schema: "schema_example",
              id: "id_example",
              plan: "plan_example",
              product: "product_example",
              skus: [
                {
                  imageType: "imageType_example",
                  securityType: [
                    "securityType_example",
                  ],
                  skuId: "skuId_example",
                },
              ],
            },
          },
        ],
        priceAndAvailabilityCustomMeter: {
          schema: "schema_example",
          customMeters: {
            "key": {
              displayName: "displayName_example",
              price: 3.14,
              unitOfMeasure: "unitOfMeasure_example",
            },
          },
          id: "id_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        priceAndAvailabilityOffer: {
          schema: "schema_example",
          id: "id_example",
          previewAudiences: [
            {
              id: "id_example",
              label: "label_example",
              type: "none",
            },
          ],
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        product: {
          schema: "schema_example",
          alias: "alias_example",
          id: "id_example",
          identity: {
            externalId: "externalId_example",
          },
          lifecycleState: "notAvailable",
          productGroup: "productGroup_example",
          resourceName: "resourceName_example",
          type: "azureApplication",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        property: {
          schema: "schema_example",
          appVersion: "appVersion_example",
          categories: {
            "key": [
              "key_example",
            ],
          },
          cloudIndustries: {
            "key": [
              "key_example",
            ],
          },
          customAmendments: [
            {
              tenants: {
                manualEntries: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
              },
              terms: "terms_example",
            },
          ],
          id: "id_example",
          industries: {
            "key": [
              "key_example",
            ],
          },
          kind: "azureSaaS",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          standardContractAmendment: "standardContractAmendment_example",
          termsConditions: "custom",
          termsOfUse: "termsOfUse_example",
          termsOfUseUrl: "termsOfUseUrl_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        reseller: {
          schema: "schema_example",
          audiences: [
            {
              description: "description_example",
              resourceId: "resourceId_example",
              type: "subscription",
            },
          ],
          id: "id_example",
          product: "product_example",
          resellerChannelState: "resellerChannelState_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        setup: {
          schema: "schema_example",
          accessUrl: "accessUrl_example",
          callToAction: "free",
          id: "id_example",
          product: "product_example",
          requireLicenseForInstall: true,
          resourceName: "resourceName_example",
          sellThroughMicrosoft: true,
          useMicrosoftLicenseManagementService: true,
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        submission: {
          schema: "schema_example",
          created: "created_example",
          deprecationSchedule: {
            schema: "schema_example",
            alternative: {
              plan: {},
              product: {},
            },
            date: "date_example",
            dateOffset: "dateOffset_example",
            reason: "criticalSecurityIssue",
          },
          id: "id_example",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          result: "succeeded",
          status: "notStarted",
          target: {
            targetId: "targetId_example",
            targetType: "flight",
          },
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        technicalConfiguration: {
          schema: "schema_example",
          azureAdAppId: "azureAdAppId_example",
          azureAdTenantId: "azureAdTenantId_example",
          connectionWebhook: "connectionWebhook_example",
          id: "id_example",
          landingPageUrl: "landingPageUrl_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
      },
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
      companyID: "companyID_example",
      currency: "currency_example",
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
      eulaType: ,
      eulaUrl: "eulaUrl_example",
      gcpProduct: {
        createTime: new Date('1970-01-01T00:00:00.00Z'),
        derivedDiscoveryState: {
          accessState: "ALLUSERS_ACCESSIBLE",
          searchState: "ADMIN_OVERRIDE_UNSEARCHABLE",
        },
        id: "id_example",
        lastPublishTime: new Date('1970-01-01T00:00:00.00Z'),
        listingSpec: {
          externalAccountSpec: {
            loginUri: "loginUri_example",
            signupUri: "signupUri_example",
            singleSignOnUri: "singleSignOnUri_example",
          },
          listingType: "BillingIntegratedManagedService",
          marketingSpec: {
            description: "description_example",
            displayNames: [
              "displayNames_example",
            ],
            documentationSpecs: [
              {
                description: "description_example",
                title: "title_example",
                uri: "uri_example",
              },
            ],
            eulaUrl: "eulaUrl_example",
            externalLicenseSpecs: [
              {
                description: "description_example",
                uri: "uri_example",
              },
            ],
            externalMarketingUrl: "externalMarketingUrl_example",
            icon: "icon_example",
            searchCategories: [
              "searchCategories_example",
            ],
            searchDescription: "searchDescription_example",
            searchKeywords: [
              "searchKeywords_example",
            ],
            signupUri: "signupUri_example",
            supportSpec: {
              description: "description_example",
              email: "email_example",
              uri: "uri_example",
            },
            tagLine: "tagLine_example",
            title: "title_example",
          },
          purchaseSpec: {
            features: [
              {
                description: "description_example",
                name: "name_example",
                title: "title_example",
              },
            ],
            metrics: [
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
            purchaseOptionSpecs: [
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
          },
          termsSpec: {
            eulaUri: "eulaUri_example",
            inlineEula: {},
            standardEula: {},
          },
        },
        marketplace: "marketplaces/google-cloud",
        name: "name_example",
        revisionCreateTime: new Date('1970-01-01T00:00:00.00Z'),
        revisionId: "revisionId_example",
        service: "service_example",
        serviceConfig: {
          billing: {
            metrics: [
              "metrics_example",
            ],
          },
          metrics: [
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
          name: "name_example",
          producerProjectId: "producerProjectId_example",
          title: "title_example",
        },
        standardOffers: [
          {
            effectiveTime: new Date('1970-01-01T00:00:00.00Z'),
            expireTime: new Date('1970-01-01T00:00:00.00Z'),
            name: "name_example",
            serviceLevel: "serviceLevel_example",
            title: "title_example",
          },
        ],
        validationSummary: ,
      },
      oracleProduct: {
        headline: "headline_example",
        iconURL: "iconURL_example",
        keywords: "keywords_example",
        lifecycleState: "lifecycleState_example",
        listingID: "listingID_example",
        listingRevisionID: "listingRevisionID_example",
        listingRevisionStatus: "listingRevisionStatus_example",
        listingType: "listingType_example",
        longDescription: "longDescription_example",
        name: "name_example",
        packageType: "packageType_example",
        pricingPlans: [
          {
            billingFrequency: "billingFrequency_example",
            description: "description_example",
            dimensions: [
              {
                billingFrequency: "billingFrequency_example",
                description: "description_example",
                includedQuantity: 3.14,
                metricType: "metricType_example",
                name: "name_example",
                rates: [
                  {
                    currency: "currency_example",
                    rate: 3.14,
                  },
                ],
              },
            ],
            name: "name_example",
            planDuration: "planDuration_example",
            planType: "planType_example",
            rates: [
              {
                currency: "currency_example",
                rate: 3.14,
              },
            ],
          },
        ],
        pricingType: "pricingType_example",
        shortDescription: "shortDescription_example",
        supportContacts: [
          {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            subject: "subject_example",
          },
        ],
        supportLinks: [
          {
            name: "name_example",
            url: "url_example",
          },
        ],
        tagline: "tagline_example",
        usageInformation: "usageInformation_example",
        version: ,
      },
      pendingSubmission: ,
      refundCancellationPolicy: "refundCancellationPolicy_example",
      sellerNotes: "sellerNotes_example",
      snowflakeProduct: {
        additionalRegions: "additionalRegions_example",
        applicationPackageName: "applicationPackageName_example",
        attachedShare: "attachedShare_example",
        autofulfillment: true,
        comment: "comment_example",
        createdOn: new Date('1970-01-01T00:00:00.00Z'),
        customizedContactInfo: "customizedContactInfo_example",
        defaultPricingPlan: {
          allowEarlyAccess: true,
          baseFee: 3.14,
          billingDuration: 1,
          currency: "currency_example",
          freeUnitKind: "freeUnitKind_example",
          freeUnits: 3.14,
          installmentSchedule: {
            defaultInstallmentAmount: 3.14,
            installmentDuration: 3.14,
            overriddenInstallments: [
              {
                installmentAmount: 3.14,
                installmentNumber: 3.14,
              },
            ],
          },
          isAutoRenewable: true,
          maxFee: 3.14,
          paymentType: "paymentType_example",
          trialUsageLimit: 3.14,
          trialUsageUnit: "trialUsageUnit_example",
          type: "type_example",
          usageUnitKind: "usageUnitKind_example",
          usageUnitPrice: 3.14,
        },
        detailedTargetAccounts: [
          {
            accountIdentifier: "accountIdentifier_example",
            companyName: "companyName_example",
          },
        ],
        distribution: "distribution_example",
        evaluationPlan: "evaluationPlan_example",
        firstPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        flags: "flags_example",
        fulfillmentType: "fulfillmentType_example",
        globalName: "globalName_example",
        isMountlessQueryable: true,
        lastApprovedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastSubmittedOn: new Date('1970-01-01T00:00:00.00Z'),
        listingType: "listingType_example",
        metadata: {
          areTermsProvidedOffline: true,
          businessNeeds: {},
          description: "description_example",
          hasFreeSampleData: true,
          isWithStandardTerms: true,
          paidAttributes: {},
          share: "share_example",
          title: "title_example",
          usage: {},
        },
        monetizationVersion: "monetizationVersion_example",
        name: "name_example",
        pricingPlans: [
          {
            baseFee: 3.14,
            billingDurationMonths: "0",
            comment: "comment_example",
            contractDurationMonths: "0",
            contractType: "contractType_example",
            currency: "currency_example",
            displayName: "displayName_example",
            metadata: {
              "key": "key_example",
            },
            name: "name_example",
            pricingModel: "pricingModel_example",
            salesMotion: "salesMotion_example",
            state: "state_example",
            updatedOn: new Date('1970-01-01T00:00:00.00Z'),
            usageDetails: {
              freeUnitKind: "freeUnitKind_example",
              freeUnits: 3.14,
              maxFee: 3.14,
              providerUsageCharges: [
                {
                  description: "description_example",
                  name: "name_example",
                  pricePerUnit: 3.14,
                  unit: "unit_example",
                },
              ],
              usageUnitKind: "usageUnitKind_example",
              usageUnitPrice: 3.14,
            },
            visibility: "visibility_example",
          },
        ],
        _private: true,
        productTypes: [
          {
            isAddon: true,
            type: "type_example",
          },
        ],
        profileName: "profileName_example",
        publishOnApproval: true,
        regions: "regions_example",
        rejectedOn: new Date('1970-01-01T00:00:00.00Z'),
        rejectedReason: "rejectedReason_example",
        replicationSchedule: "replicationSchedule_example",
        retiredOn: new Date('1970-01-01T00:00:00.00Z'),
        scheduledDropTime: new Date('1970-01-01T00:00:00.00Z'),
        shareType: "shareType_example",
        state: "state_example",
        targetAccounts: "targetAccounts_example",
        trialDetails: {
          description: "description_example",
          trialTimeLimit: 3.14,
          trialType: "trialType_example",
        },
        unpublishedByAdminReason: "unpublishedByAdminReason_example",
        updatedOn: new Date('1970-01-01T00:00:00.00Z'),
      },
      stripeProduct: {
        active: true,
        created: 1,
        description: "description_example",
        id: "id_example",
        images: [
          "images_example",
        ],
        livemode: true,
        marketingFeatures: [
          {
            name: "name_example",
          },
        ],
        metadata: {
          "key": "key_example",
        },
        name: "name_example",
        object: "object_example",
        packageDimensions: ,
        shippable: true,
        statementDescriptor: "statementDescriptor_example",
        taxCode: {},
        unitLabel: "unitLabel_example",
        updated: 1,
        url: "url_example",
      },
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
    organizationID: "organizationID_example",
    partner: "",
    partnerID: "partnerID_example",
    productType: "UNKNOWN",
    sellerID: "sellerID_example",
    service: "DEFAULT",
    status: "status_example",
  },
};

const data = await apiInstance.publishProduct(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadProduct**| the product to publish |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined


### Return type

**WorkloadProduct**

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
**404** | Not found error |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **queryProducts**
> CrudListBaseResponseOrmProduct queryProducts()

Query products with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiQueryProductsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiQueryProductsRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Number of items per page (default 10, max 200) (optional)
  pageSize: 1,
    // Page number (default 1) (optional)
  pageNumber: 1,
    // Comma-separated fields to return (e.g., \'id,name,status\'). Dot notation supported. Ignored when forCreateOffer=true. (optional)
  fields: "fields_example",
    // LISP-style filter expression (e.g., \'(= partner \\ (optional)
  q: "q_example",
    // Sort fields: \'field:asc,field2:desc\' or \'-field,field2\' format (optional)
  s: "s_example",
    // When true, runs the per-org JS filter (FilterProductsForCreateOffer) on the page. fields= is ignored at the DB-SELECT level so the JS sandbox sees complete records. (optional)
  forCreateOffer: true,
    // Forwarded to the JS sandbox as $salesforceOpportunityId. Only used when forCreateOffer=true. (optional)
  salesforceOpportunityId: "salesforceOpportunityId_example",
    // Forwarded to the JS sandbox as $salesforceQuoteId. Only used when forCreateOffer=true. (optional)
  salesforceQuoteId: "salesforceQuoteId_example",
    // Forwarded to the JS sandbox as $hubspotDealId. Only used when forCreateOffer=true. (optional)
  hubspotDealId: "hubspotDealId_example",
    // Forwarded to the JS sandbox as $dynamics365OpportunityId (Dataverse opportunity GUID). Only used when forCreateOffer=true. (optional)
  dynamics365OpportunityId: "dynamics365OpportunityId_example",
};

const data = await apiInstance.queryProducts(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **pageSize** | [**number**] | Number of items per page (default 10, max 200) | (optional) defaults to undefined
 **pageNumber** | [**number**] | Page number (default 1) | (optional) defaults to undefined
 **fields** | [**string**] | Comma-separated fields to return (e.g., \&#39;id,name,status\&#39;). Dot notation supported. Ignored when forCreateOffer&#x3D;true. | (optional) defaults to undefined
 **q** | [**string**] | LISP-style filter expression (e.g., \&#39;(&#x3D; partner \\ | (optional) defaults to undefined
 **s** | [**string**] | Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format | (optional) defaults to undefined
 **forCreateOffer** | [**boolean**] | When true, runs the per-org JS filter (FilterProductsForCreateOffer) on the page. fields&#x3D; is ignored at the DB-SELECT level so the JS sandbox sees complete records. | (optional) defaults to undefined
 **salesforceOpportunityId** | [**string**] | Forwarded to the JS sandbox as $salesforceOpportunityId. Only used when forCreateOffer&#x3D;true. | (optional) defaults to undefined
 **salesforceQuoteId** | [**string**] | Forwarded to the JS sandbox as $salesforceQuoteId. Only used when forCreateOffer&#x3D;true. | (optional) defaults to undefined
 **hubspotDealId** | [**string**] | Forwarded to the JS sandbox as $hubspotDealId. Only used when forCreateOffer&#x3D;true. | (optional) defaults to undefined
 **dynamics365OpportunityId** | [**string**] | Forwarded to the JS sandbox as $dynamics365OpportunityId (Dataverse opportunity GUID). Only used when forCreateOffer&#x3D;true. | (optional) defaults to undefined


### Return type

**CrudListBaseResponseOrmProduct**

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

# **updateProduct**
> WorkloadProduct updateProduct(data)

update product info, no price update is allowed via this API.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiUpdateProductRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiUpdateProductRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
    // the product to update
  data: {
    createdBy: "createdBy_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    externalID: "externalID_example",
    fulfillmentUrl: "fulfillmentUrl_example",
    id: "id_example",
    info: {
      alibabaProduct: {
        auditFailMsg: "auditFailMsg_example",
        auditStatus: "auditStatus_example",
        auditTime: 1,
        code: "code_example",
        description: "description_example",
        frontCategoryId: 1,
        gmtCreated: 1,
        gmtModified: 1,
        name: "name_example",
        picUrl: "picUrl_example",
        productExtras: {
          productExtra: [
            {
              key: "key_example",
              label: "label_example",
              order: 1,
              type: "type_example",
              values: {},
            },
          ],
        },
        productSkus: {
          productSku: [
            {
              chargeType: "chargeType_example",
              code: "code_example",
              constraints: "constraints_example",
              hidden: true,
              modules: {
                module: [
                  {
                    code: "code_example",
                    id: "id_example",
                    name: "name_example",
                    properties: {
                      property: [
                        {
                          displayUnit: "displayUnit_example",
                          key: "key_example",
                          name: "name_example",
                          propertyValues: {
                            propertyValue: [
                              {
                                displayName: "displayName_example",
                                max: "max_example",
                                min: "min_example",
                                remark: "remark_example",
                                step: "step_example",
                                type: "type_example",
                                value: "value_example",
                              },
                            ],
                          },
                          showType: "showType_example",
                        },
                      ],
                    },
                  },
                ],
              },
              name: "name_example",
              orderPeriods: {
                orderPeriod: [
                  {
                    name: "name_example",
                    periodType: "periodType_example",
                  },
                ],
              },
            },
          ],
        },
        requestId: "requestId_example",
        score: 3.14,
        shopInfo: {
          emails: "emails_example",
          id: 1,
          name: "name_example",
          telephones: {
            telephone: [
              "telephone_example",
            ],
          },
          wangWangs: {
            wangWang: [
              {
                remark: "remark_example",
                userName: "userName_example",
              },
            ],
          },
        },
        shortDescription: "shortDescription_example",
        status: "status_example",
        supplierPk: 1,
        type: "type_example",
        useCount: 1,
      },
      attributes: {
        "key": "key_example",
      },
      awsAmiProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsContainerProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsMachineLearningProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsProfessionalServicesProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsPurchaseConstraints: {
        multipleDimensionSelection: ,
        quantityConfiguration: ,
      },
      awsSaasProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsServiceIntegratedProduct: ,
      awsSnsSubscriptions: [
        {
          endpoint: "endpoint_example",
          protocol: "protocol_example",
          status: "UNKNOWN",
          subscriptionArn: "subscriptionArn_example",
          topicArn: "topicArn_example",
        },
      ],
      azureProduct: {
        availabilities: [
          {
            emailAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            enterpriseLicensing: "enterpriseLicensing_example",
            id: "id_example",
            resourceType: "resourceType_example",
            subscriptionAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            visibility: "visibility_example",
          },
        ],
        branches: [
          {
            currentDraftInstanceID: "currentDraftInstanceID_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            module: "module_example",
            resourceType: "resourceType_example",
            type: "type_example",
            variantID: "variantID_example",
          },
        ],
        externalIDs: [
          {
            type: "type_example",
            value: "value_example",
          },
        ],
        id: "id_example",
        isModularPublishing: true,
        listings: [
          {
            accessInformation: "accessInformation_example",
            assets: [
              {
                description: "description_example",
                fileName: "fileName_example",
                fileSasUri: "fileSasUri_example",
                friendlyName: "friendlyName_example",
                id: "id_example",
                order: 1,
                publisherDefinedSasUri: "publisherDefinedSasUri_example",
                resourceType: "ListingAsset",
                state: "PendingUpload",
                type: "type_example",
              },
            ],
            compatibleProducts: [
              "compatibleProducts_example",
            ],
            description: "description_example",
            gettingStartedInstructions: "gettingStartedInstructions_example",
            id: "id_example",
            keywords: [
              "keywords_example",
            ],
            languageCode: "languageCode_example",
            listingContacts: [
              {
                email: "email_example",
                name: "name_example",
                phone: "phone_example",
                type: "CustomerSupport",
                uri: "uri_example",
              },
            ],
            listingUris: [
              {
                displayText: "displayText_example",
                subtype: "subtype_example",
                type: "type_example",
                uri: "uri_example",
              },
            ],
            productDisplayName: "productDisplayName_example",
            publisherName: "publisherName_example",
            resourceType: "AzureListing",
            shortDescription: "shortDescription_example",
            summary: "summary_example",
            title: "title_example",
          },
        ],
        name: "name_example",
        packageConfigurations: [
          {
            azureActiveDirectoryApplicationID: "azureActiveDirectoryApplicationID_example",
            azureActiveDirectoryTenantID: "azureActiveDirectoryTenantID_example",
            connectionWebhook: "connectionWebhook_example",
            id: "id_example",
            landingPageUri: "landingPageUri_example",
            resourceType: "AzureSoftwareAsAServicePackageConfiguration",
          },
        ],
        plans: [
          {
            schema: "schema_example",
            autoActivation: true,
            autoActivationConfiguration: ,
            externalId: "externalId_example",
            id: "id_example",
            lifecycleState: "notAvailable",
            offerPricingType: ,
            plan: "plan_example",
            planName: "planName_example",
            pricing: {
              customMeters: {
                meters: {},
                priceInputOption: "perMarket",
              },
              licenseModel: "byol",
              recurrentPrice: {
                priceInputOption: "perMarket",
                prices: [
                  {
                    billingFrequency: ,
                    billingTerm: {
                      type: "day",
                      value: 3.14,
                    },
                    contractDuration: ,
                    flexibleSchedule: ,
                    paymentOption: {
                      type: "day",
                      value: 3.14,
                    },
                    pricePerPaymentInUsd: 3.14,
                    prices: [
                      {
                        currency: "currency_example",
                        markets: [
                          "markets_example",
                        ],
                        price: 3.14,
                        prices: {},
                      },
                    ],
                    renewalBehavior: "renewToPrivateOffer",
                    renewalBillingFrequency: {
                      type: "day",
                      value: 3.14,
                    },
                    renewalContractDuration: {
                      type: "day",
                      value: 3.14,
                    },
                  },
                ],
                recurrentPriceMode: "flatRate",
                userLimits: {
                  max: 3.14,
                  min: 3.14,
                },
              },
              systemMeterPricing: {
                price: 3.14,
                priceInputOption: "perCore",
                prices: [
                  {
                    currency: "currency_example",
                    markets: [
                      "markets_example",
                    ],
                    price: 3.14,
                    prices: {},
                  },
                ],
              },
            },
            product: "product_example",
            resourceName: "resourceName_example",
            softwareReservation: {
              paymentSchedule: {
                type: "day",
                value: 3.14,
              },
              reservationDuration: {
                type: "day",
                value: 3.14,
              },
              vmPrices: {
                "key": {
                  flexibleSchedule: ,
                  quantity: 3.14,
                  unitPricePerPaymentPeriodInUsd: 3.14,
                },
              },
            },
            subType: "subType_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
            visibility: "visible",
          },
        ],
        properties: [
          {
            additionalCategories: [
              "additionalCategories_example",
            ],
            appVersion: "appVersion_example",
            applicableProducts: [
              "applicableProducts_example",
            ],
            categories: [
              "categories_example",
            ],
            customAmendments: [
              "customAmendments_example",
            ],
            extendedProperties: [
              "extendedProperties_example",
            ],
            globalAmendmentTerms: "globalAmendmentTerms_example",
            hideKeys: [
              "hideKeys_example",
            ],
            id: "id_example",
            industries: [
              "industries_example",
            ],
            leveledCategories: {},
            leveledIndustries: {},
            marketingOnlyChange: true,
            productTags: [
              "productTags_example",
            ],
            resourceType: "resourceType_example",
            submissionVersion: "submissionVersion_example",
            termsOfUse: "termsOfUse_example",
            useEnterpriseContract: true,
          },
        ],
        resourceType: "resourceType_example",
        setup: ,
        submissions: [
          {
            areResourcesReady: true,
            friendlyName: "friendlyName_example",
            id: "id_example",
            pendingUpdateInfo: {
              status: "status_example",
              updateType: "updateType_example",
            },
            publishedTimeInUtc: new Date('1970-01-01T00:00:00.00Z'),
            releaseNumber: 1,
            resourceType: "Submission",
            resources: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            state: "Inprogress",
            subState: "InDraft",
            targets: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            variantResources: [
              {
                resources: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                variantID: "variantID_example",
              },
            ],
          },
        ],
        variants: [
          {
            azureGovernmentCertifications: [
              {
                title: "title_example",
                uri: "uri_example",
                validationResults: [
                  {
                    errorMessage: "errorMessage_example",
                    memberNames: [
                      "memberNames_example",
                    ],
                  },
                ],
              },
            ],
            cloudAvailabilities: [
              "cloudAvailabilities_example",
            ],
            conversionPaths: "conversionPaths_example",
            extendedProperties: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            externalID: "externalID_example",
            featureAvailabilities: [
              {
                customMeters: [
                  {
                    displayName: "displayName_example",
                    id: "id_example",
                    includedBaseQuantities: [
                      {
                        isInfinite: true,
                        quantity: 3.14,
                        recurringUnit: "Monthly",
                      },
                    ],
                    isEnabled: true,
                    priceInUsd: 3.14,
                    uniqueID: "uniqueID_example",
                    unitOfMeasure: "unitOfMeasure_example",
                  },
                ],
                id: "id_example",
                isHidden: true,
                marketStates: [
                  {
                    marketCode: "marketCode_example",
                    state: "Disabled",
                  },
                ],
                markets: [
                  {
                    friendlyName: "friendlyName_example",
                    marketCode: "marketCode_example",
                  },
                ],
                priceSchedules: [
                  {
                    dateTimeRange: {
                      endAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                      startAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                    },
                    friendlyName: "friendlyName_example",
                    isBaseSchedule: true,
                    marketCodes: [
                      "marketCodes_example",
                    ],
                    schedules: [
                      {
                        priceCadence: {
                          type: "Month",
                          value: 1,
                        },
                        pricingModel: "Flat",
                        pricingUnits: [
                          {
                            isUnlimitedUnit: true,
                            lowerUnit: 1,
                            name: "sharedcore",
                            unitType: "unitType_example",
                            upperUnit: 1,
                          },
                        ],
                        retailPrice: {
                          currencyCode: "currencyCode_example",
                          openPrice: 3.14,
                          priceTierID: "priceTierID_example",
                        },
                      },
                    ],
                  },
                ],
                properties: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                resourceType: "resourceType_example",
                subscriptionAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                tenantAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                trial: {
                  dateTimeRange: {
                    endAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                    startAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                  },
                  duration: 1,
                  durationType: "Minute",
                  type: "NoTrial",
                },
                visibility: "Public",
              },
            ],
            friendlyName: "friendlyName_example",
            id: "id_example",
            leadGenID: "leadGenID_example",
            referenceVariantID: "referenceVariantID_example",
            resourceType: "AzureSkuVariant",
            state: "InActive",
            subType: "solution-template",
          },
        ],
      },
      azureProductResource: {
        customerLeads: {
          schema: "schema_example",
          blobLeadConfiguration: {},
          dynamicsLeadConfiguration: {},
          emailLeadConfiguration: {},
          httpsEndpointLeadConfiguration: {},
          id: "id_example",
          leadDestination: "none",
          marketoLeadConfiguration: {},
          product: "product_example",
          resourceName: "resourceName_example",
          salesforceLeadConfiguration: {},
          tableLeadConfiguration: {},
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listing: {
          schema: "schema_example",
          cloudSolutionProviderContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          cloudSolutionProviderMarketingMaterials: "cloudSolutionProviderMarketingMaterials_example",
          description: "description_example",
          engineeringContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          generalLinks: [
            {
              displayText: "displayText_example",
              link: "link_example",
            },
          ],
          gettingStartedInstructions: "gettingStartedInstructions_example",
          gloabalSupportWebsite: "gloabalSupportWebsite_example",
          governmentSupportWebsite: "governmentSupportWebsite_example",
          id: "id_example",
          kind: "azureSaaS",
          languageId: "languageId_example",
          lifecycleState: ,
          privacyPolicyLink: "privacyPolicyLink_example",
          product: "product_example",
          resourceName: "resourceName_example",
          searchKeywords: [
            "searchKeywords_example",
          ],
          searchResultSummary: "searchResultSummary_example",
          shortDescription: "shortDescription_example",
          supportContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          title: "title_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listingAssets: [
          {
            schema: "schema_example",
            description: "description_example",
            displayOrder: 1,
            fileName: "fileName_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            kind: "azure",
            languageId: "languageId_example",
            lifecycleState: ,
            listing: "listing_example",
            product: "product_example",
            resourceName: "resourceName_example",
            type: "azureLogoSmall",
            url: "url_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
          },
        ],
        plans: [
          {
            containerTechnicalConfiguration: {
              schema: "schema_example",
              clusterExtensionType: "clusterExtensionType_example",
              cnabReferences: [
                {
                  digest: "digest_example",
                  registryName: "registryName_example",
                  repositoryName: "repositoryName_example",
                  resourceGroupName: "resourceGroupName_example",
                  subscriptionID: "subscriptionID_example",
                  tag: "tag_example",
                  tenantID: "tenantID_example",
                },
              ],
              id: "id_example",
              payloadType: "payloadType_example",
              plan: "plan_example",
              product: "product_example",
            },
            plan: {
              schema: "schema_example",
              alias: "alias_example",
              azureGovernmentCertifications: [
                {
                  link: "link_example",
                  name: "name_example",
                },
              ],
              azureRegions: [
                "azureRegions_example",
              ],
              deprecationSchedule: {
                schema: "schema_example",
                alternative: {
                  plan: {},
                  product: {},
                },
                date: "date_example",
                dateOffset: "dateOffset_example",
                reason: "criticalSecurityIssue",
              },
              displayRank: 1,
              id: "id_example",
              identity: {
                externalId: "externalId_example",
              },
              lifecycleState: "notAvailable",
              product: "product_example",
              resourceName: "resourceName_example",
              subtype: "managedApplication",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            planListing: {
              schema: "schema_example",
              description: "description_example",
              id: "id_example",
              kind: "azureVM-plan",
              languageId: "languageId_example",
              lifecycleState: "notAvailable",
              name: "name_example",
              plan: "plan_example",
              product: "product_example",
              resourceName: "resourceName_example",
              summary: "summary_example",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            priceAndAvailabilityPlan: {
              schema: "schema_example",
              audience: "public",
              billingTag: "billingTag_example",
              id: "id_example",
              markets: [
                "markets_example",
              ],
              meterDefine: "meterDefine_example",
              plan: "plan_example",
              pricing: {
                corePricing: {
                  price: 3.14,
                  priceInputOption: "free",
                  pricePerCore: 3.14,
                  pricePerCoreSize: {},
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
                customMeters: {
                  meters: {
                    "key": {
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      includedQuantities: [
                        {
                          billingTerm: {
                            type: "day",
                            value: 3.14,
                          },
                          contractDuration: {
                            type: "day",
                            value: 3.14,
                          },
                          isInfinite: true,
                          quantity: 3.14,
                        },
                      ],
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                    },
                  },
                  priceInputOption: "perMarket",
                },
                licenseModel: "byol",
                recurrentPrice: {
                  priceInputOption: "perMarket",
                  prices: [
                    {
                      billingFrequency: ,
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      contractDuration: ,
                      flexibleSchedule: ,
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                      renewalBehavior: "renewToPrivateOffer",
                      renewalBillingFrequency: {
                        type: "day",
                        value: 3.14,
                      },
                      renewalContractDuration: {
                        type: "day",
                        value: 3.14,
                      },
                    },
                  ],
                  recurrentPriceMode: "flatRate",
                  userLimits: {
                    max: 3.14,
                    min: 3.14,
                  },
                },
                systemMeterPricing: {
                  price: 3.14,
                  priceInputOption: "perCore",
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
              },
              privateAudiences: [
                {
                  id: "id_example",
                  label: "label_example",
                  type: "none",
                },
              ],
              product: "product_example",
              resourceName: "resourceName_example",
              softwareReservation: [
                {
                  percentageSave: 3.14,
                  term: 3.14,
                  type: "month",
                },
              ],
              trial: {
                type: "day",
                value: 3.14,
              },
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
              visibility: "visible",
            },
            vmTechnicalConfiguration: {
              schema: "schema_example",
              id: "id_example",
              plan: "plan_example",
              product: "product_example",
              skus: [
                {
                  imageType: "imageType_example",
                  securityType: [
                    "securityType_example",
                  ],
                  skuId: "skuId_example",
                },
              ],
            },
          },
        ],
        priceAndAvailabilityCustomMeter: {
          schema: "schema_example",
          customMeters: {
            "key": {
              displayName: "displayName_example",
              price: 3.14,
              unitOfMeasure: "unitOfMeasure_example",
            },
          },
          id: "id_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        priceAndAvailabilityOffer: {
          schema: "schema_example",
          id: "id_example",
          previewAudiences: [
            {
              id: "id_example",
              label: "label_example",
              type: "none",
            },
          ],
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        product: {
          schema: "schema_example",
          alias: "alias_example",
          id: "id_example",
          identity: {
            externalId: "externalId_example",
          },
          lifecycleState: "notAvailable",
          productGroup: "productGroup_example",
          resourceName: "resourceName_example",
          type: "azureApplication",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        property: {
          schema: "schema_example",
          appVersion: "appVersion_example",
          categories: {
            "key": [
              "key_example",
            ],
          },
          cloudIndustries: {
            "key": [
              "key_example",
            ],
          },
          customAmendments: [
            {
              tenants: {
                manualEntries: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
              },
              terms: "terms_example",
            },
          ],
          id: "id_example",
          industries: {
            "key": [
              "key_example",
            ],
          },
          kind: "azureSaaS",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          standardContractAmendment: "standardContractAmendment_example",
          termsConditions: "custom",
          termsOfUse: "termsOfUse_example",
          termsOfUseUrl: "termsOfUseUrl_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        reseller: {
          schema: "schema_example",
          audiences: [
            {
              description: "description_example",
              resourceId: "resourceId_example",
              type: "subscription",
            },
          ],
          id: "id_example",
          product: "product_example",
          resellerChannelState: "resellerChannelState_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        setup: {
          schema: "schema_example",
          accessUrl: "accessUrl_example",
          callToAction: "free",
          id: "id_example",
          product: "product_example",
          requireLicenseForInstall: true,
          resourceName: "resourceName_example",
          sellThroughMicrosoft: true,
          useMicrosoftLicenseManagementService: true,
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        submission: {
          schema: "schema_example",
          created: "created_example",
          deprecationSchedule: {
            schema: "schema_example",
            alternative: {
              plan: {},
              product: {},
            },
            date: "date_example",
            dateOffset: "dateOffset_example",
            reason: "criticalSecurityIssue",
          },
          id: "id_example",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          result: "succeeded",
          status: "notStarted",
          target: {
            targetId: "targetId_example",
            targetType: "flight",
          },
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        technicalConfiguration: {
          schema: "schema_example",
          azureAdAppId: "azureAdAppId_example",
          azureAdTenantId: "azureAdTenantId_example",
          connectionWebhook: "connectionWebhook_example",
          id: "id_example",
          landingPageUrl: "landingPageUrl_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
      },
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
      companyID: "companyID_example",
      currency: "currency_example",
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
      eulaType: ,
      eulaUrl: "eulaUrl_example",
      gcpProduct: {
        createTime: new Date('1970-01-01T00:00:00.00Z'),
        derivedDiscoveryState: {
          accessState: "ALLUSERS_ACCESSIBLE",
          searchState: "ADMIN_OVERRIDE_UNSEARCHABLE",
        },
        id: "id_example",
        lastPublishTime: new Date('1970-01-01T00:00:00.00Z'),
        listingSpec: {
          externalAccountSpec: {
            loginUri: "loginUri_example",
            signupUri: "signupUri_example",
            singleSignOnUri: "singleSignOnUri_example",
          },
          listingType: "BillingIntegratedManagedService",
          marketingSpec: {
            description: "description_example",
            displayNames: [
              "displayNames_example",
            ],
            documentationSpecs: [
              {
                description: "description_example",
                title: "title_example",
                uri: "uri_example",
              },
            ],
            eulaUrl: "eulaUrl_example",
            externalLicenseSpecs: [
              {
                description: "description_example",
                uri: "uri_example",
              },
            ],
            externalMarketingUrl: "externalMarketingUrl_example",
            icon: "icon_example",
            searchCategories: [
              "searchCategories_example",
            ],
            searchDescription: "searchDescription_example",
            searchKeywords: [
              "searchKeywords_example",
            ],
            signupUri: "signupUri_example",
            supportSpec: {
              description: "description_example",
              email: "email_example",
              uri: "uri_example",
            },
            tagLine: "tagLine_example",
            title: "title_example",
          },
          purchaseSpec: {
            features: [
              {
                description: "description_example",
                name: "name_example",
                title: "title_example",
              },
            ],
            metrics: [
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
            purchaseOptionSpecs: [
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
          },
          termsSpec: {
            eulaUri: "eulaUri_example",
            inlineEula: {},
            standardEula: {},
          },
        },
        marketplace: "marketplaces/google-cloud",
        name: "name_example",
        revisionCreateTime: new Date('1970-01-01T00:00:00.00Z'),
        revisionId: "revisionId_example",
        service: "service_example",
        serviceConfig: {
          billing: {
            metrics: [
              "metrics_example",
            ],
          },
          metrics: [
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
          name: "name_example",
          producerProjectId: "producerProjectId_example",
          title: "title_example",
        },
        standardOffers: [
          {
            effectiveTime: new Date('1970-01-01T00:00:00.00Z'),
            expireTime: new Date('1970-01-01T00:00:00.00Z'),
            name: "name_example",
            serviceLevel: "serviceLevel_example",
            title: "title_example",
          },
        ],
        validationSummary: ,
      },
      oracleProduct: {
        headline: "headline_example",
        iconURL: "iconURL_example",
        keywords: "keywords_example",
        lifecycleState: "lifecycleState_example",
        listingID: "listingID_example",
        listingRevisionID: "listingRevisionID_example",
        listingRevisionStatus: "listingRevisionStatus_example",
        listingType: "listingType_example",
        longDescription: "longDescription_example",
        name: "name_example",
        packageType: "packageType_example",
        pricingPlans: [
          {
            billingFrequency: "billingFrequency_example",
            description: "description_example",
            dimensions: [
              {
                billingFrequency: "billingFrequency_example",
                description: "description_example",
                includedQuantity: 3.14,
                metricType: "metricType_example",
                name: "name_example",
                rates: [
                  {
                    currency: "currency_example",
                    rate: 3.14,
                  },
                ],
              },
            ],
            name: "name_example",
            planDuration: "planDuration_example",
            planType: "planType_example",
            rates: [
              {
                currency: "currency_example",
                rate: 3.14,
              },
            ],
          },
        ],
        pricingType: "pricingType_example",
        shortDescription: "shortDescription_example",
        supportContacts: [
          {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            subject: "subject_example",
          },
        ],
        supportLinks: [
          {
            name: "name_example",
            url: "url_example",
          },
        ],
        tagline: "tagline_example",
        usageInformation: "usageInformation_example",
        version: ,
      },
      pendingSubmission: ,
      refundCancellationPolicy: "refundCancellationPolicy_example",
      sellerNotes: "sellerNotes_example",
      snowflakeProduct: {
        additionalRegions: "additionalRegions_example",
        applicationPackageName: "applicationPackageName_example",
        attachedShare: "attachedShare_example",
        autofulfillment: true,
        comment: "comment_example",
        createdOn: new Date('1970-01-01T00:00:00.00Z'),
        customizedContactInfo: "customizedContactInfo_example",
        defaultPricingPlan: {
          allowEarlyAccess: true,
          baseFee: 3.14,
          billingDuration: 1,
          currency: "currency_example",
          freeUnitKind: "freeUnitKind_example",
          freeUnits: 3.14,
          installmentSchedule: {
            defaultInstallmentAmount: 3.14,
            installmentDuration: 3.14,
            overriddenInstallments: [
              {
                installmentAmount: 3.14,
                installmentNumber: 3.14,
              },
            ],
          },
          isAutoRenewable: true,
          maxFee: 3.14,
          paymentType: "paymentType_example",
          trialUsageLimit: 3.14,
          trialUsageUnit: "trialUsageUnit_example",
          type: "type_example",
          usageUnitKind: "usageUnitKind_example",
          usageUnitPrice: 3.14,
        },
        detailedTargetAccounts: [
          {
            accountIdentifier: "accountIdentifier_example",
            companyName: "companyName_example",
          },
        ],
        distribution: "distribution_example",
        evaluationPlan: "evaluationPlan_example",
        firstPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        flags: "flags_example",
        fulfillmentType: "fulfillmentType_example",
        globalName: "globalName_example",
        isMountlessQueryable: true,
        lastApprovedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastSubmittedOn: new Date('1970-01-01T00:00:00.00Z'),
        listingType: "listingType_example",
        metadata: {
          areTermsProvidedOffline: true,
          businessNeeds: {},
          description: "description_example",
          hasFreeSampleData: true,
          isWithStandardTerms: true,
          paidAttributes: {},
          share: "share_example",
          title: "title_example",
          usage: {},
        },
        monetizationVersion: "monetizationVersion_example",
        name: "name_example",
        pricingPlans: [
          {
            baseFee: 3.14,
            billingDurationMonths: "0",
            comment: "comment_example",
            contractDurationMonths: "0",
            contractType: "contractType_example",
            currency: "currency_example",
            displayName: "displayName_example",
            metadata: {
              "key": "key_example",
            },
            name: "name_example",
            pricingModel: "pricingModel_example",
            salesMotion: "salesMotion_example",
            state: "state_example",
            updatedOn: new Date('1970-01-01T00:00:00.00Z'),
            usageDetails: {
              freeUnitKind: "freeUnitKind_example",
              freeUnits: 3.14,
              maxFee: 3.14,
              providerUsageCharges: [
                {
                  description: "description_example",
                  name: "name_example",
                  pricePerUnit: 3.14,
                  unit: "unit_example",
                },
              ],
              usageUnitKind: "usageUnitKind_example",
              usageUnitPrice: 3.14,
            },
            visibility: "visibility_example",
          },
        ],
        _private: true,
        productTypes: [
          {
            isAddon: true,
            type: "type_example",
          },
        ],
        profileName: "profileName_example",
        publishOnApproval: true,
        regions: "regions_example",
        rejectedOn: new Date('1970-01-01T00:00:00.00Z'),
        rejectedReason: "rejectedReason_example",
        replicationSchedule: "replicationSchedule_example",
        retiredOn: new Date('1970-01-01T00:00:00.00Z'),
        scheduledDropTime: new Date('1970-01-01T00:00:00.00Z'),
        shareType: "shareType_example",
        state: "state_example",
        targetAccounts: "targetAccounts_example",
        trialDetails: {
          description: "description_example",
          trialTimeLimit: 3.14,
          trialType: "trialType_example",
        },
        unpublishedByAdminReason: "unpublishedByAdminReason_example",
        updatedOn: new Date('1970-01-01T00:00:00.00Z'),
      },
      stripeProduct: {
        active: true,
        created: 1,
        description: "description_example",
        id: "id_example",
        images: [
          "images_example",
        ],
        livemode: true,
        marketingFeatures: [
          {
            name: "name_example",
          },
        ],
        metadata: {
          "key": "key_example",
        },
        name: "name_example",
        object: "object_example",
        packageDimensions: ,
        shippable: true,
        statementDescriptor: "statementDescriptor_example",
        taxCode: {},
        unitLabel: "unitLabel_example",
        updated: 1,
        url: "url_example",
      },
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
    organizationID: "organizationID_example",
    partner: "",
    partnerID: "partnerID_example",
    productType: "UNKNOWN",
    sellerID: "sellerID_example",
    service: "DEFAULT",
    status: "status_example",
  },
};

const data = await apiInstance.updateProduct(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadProduct**| the product to update |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined


### Return type

**WorkloadProduct**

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

# **updateProductFulfillmentUrl**
> WorkloadProduct updateProductFulfillmentUrl(data)

update the fulfillment url of the given product

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiUpdateProductFulfillmentUrlRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiUpdateProductFulfillmentUrlRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
    // Update Product Params
  data: {
    fulfillmentUrl: "fulfillmentUrl_example",
    id: "id_example",
    organizationID: "organizationID_example",
  },
};

const data = await apiInstance.updateProductFulfillmentUrl(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **UpdateProductParams**| Update Product Params |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined


### Return type

**WorkloadProduct**

### Authorization

[APIKeyAuth](README.md#APIKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateProductMetaInfo**
> WorkloadMetaInfo updateProductMetaInfo(data)

Update the meta info of the given product.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiUpdateProductMetaInfoRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiUpdateProductMetaInfoRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
    // Product meta info to update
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

const data = await apiInstance.updateProductMetaInfo(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadMetaInfo**| Product meta info to update |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined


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

# **updateProductPrice**
> UpdateProductPriceResponse updateProductPrice(data)

Update AWS or Azure product pricing with one partner-agnostic request (plans[] with commits + dimensions). Azure auto-goes-live. Set skipProductUpdate (without plans) to leave the list price unchanged and instead re-apply each AWS private offer\'s stored discount to the current list price of the product\'s usage dimensions; offers priced with committed or upfront terms are not re-priced.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiUpdateProductPriceRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiUpdateProductPriceRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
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

const data = await apiInstance.updateProductPrice(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **UpdateProductPriceRequest**| the unified pricing changes |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined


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
**409** | Conflict: a change to this product is still being processed by the marketplace |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **updateProductPricing**
> WorkloadProduct updateProductPricing(data)

update product pricing/terms info.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiUpdateProductPricingRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiUpdateProductPricingRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
    // the product with updated pricing
  data: {
    createdBy: "createdBy_example",
    creationTime: new Date('1970-01-01T00:00:00.00Z'),
    externalID: "externalID_example",
    fulfillmentUrl: "fulfillmentUrl_example",
    id: "id_example",
    info: {
      alibabaProduct: {
        auditFailMsg: "auditFailMsg_example",
        auditStatus: "auditStatus_example",
        auditTime: 1,
        code: "code_example",
        description: "description_example",
        frontCategoryId: 1,
        gmtCreated: 1,
        gmtModified: 1,
        name: "name_example",
        picUrl: "picUrl_example",
        productExtras: {
          productExtra: [
            {
              key: "key_example",
              label: "label_example",
              order: 1,
              type: "type_example",
              values: {},
            },
          ],
        },
        productSkus: {
          productSku: [
            {
              chargeType: "chargeType_example",
              code: "code_example",
              constraints: "constraints_example",
              hidden: true,
              modules: {
                module: [
                  {
                    code: "code_example",
                    id: "id_example",
                    name: "name_example",
                    properties: {
                      property: [
                        {
                          displayUnit: "displayUnit_example",
                          key: "key_example",
                          name: "name_example",
                          propertyValues: {
                            propertyValue: [
                              {
                                displayName: "displayName_example",
                                max: "max_example",
                                min: "min_example",
                                remark: "remark_example",
                                step: "step_example",
                                type: "type_example",
                                value: "value_example",
                              },
                            ],
                          },
                          showType: "showType_example",
                        },
                      ],
                    },
                  },
                ],
              },
              name: "name_example",
              orderPeriods: {
                orderPeriod: [
                  {
                    name: "name_example",
                    periodType: "periodType_example",
                  },
                ],
              },
            },
          ],
        },
        requestId: "requestId_example",
        score: 3.14,
        shopInfo: {
          emails: "emails_example",
          id: 1,
          name: "name_example",
          telephones: {
            telephone: [
              "telephone_example",
            ],
          },
          wangWangs: {
            wangWang: [
              {
                remark: "remark_example",
                userName: "userName_example",
              },
            ],
          },
        },
        shortDescription: "shortDescription_example",
        status: "status_example",
        supplierPk: 1,
        type: "type_example",
        useCount: 1,
      },
      attributes: {
        "key": "key_example",
      },
      awsAmiProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsContainerProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsMachineLearningProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsProfessionalServicesProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsPurchaseConstraints: {
        multipleDimensionSelection: ,
        quantityConfiguration: ,
      },
      awsSaasProduct: {
        description: {
          associatedProducts: {},
          categories: [
            "categories_example",
          ],
          euW8Submitted: true,
          highlights: [
            "highlights_example",
          ],
          longDescription: "longDescription_example",
          manufacturer: "manufacturer_example",
          productCode: "productCode_example",
          productTitle: "productTitle_example",
          registered: true,
          searchKeywords: [
            "searchKeywords_example",
          ],
          shortDescription: "shortDescription_example",
          sku: "sku_example",
          usW9Submitted: true,
          visibility: "Limited",
        },
        dimensions: [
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
        promotionalResources: {
          additionalResources: [
            {
              text: "text_example",
              type: "type_example",
              url: "url_example",
            },
          ],
          logoUrl: "logoUrl_example",
          videos: [
            {
              title: "title_example",
              type: "type_example",
              url: "url_example",
            },
          ],
        },
        repositories: [
          {
            type: "type_example",
            url: "url_example",
          },
        ],
        signatureVerificationKeys: [
          {
            publicKey: "publicKey_example",
            publicKeyVersion: 1,
            status: "status_example",
          },
        ],
        supportInformation: {
          description: "description_example",
        },
        targeting: ,
        versions: [
          {
            creationDate: new Date('1970-01-01T00:00:00.00Z'),
            deliveryOptions: [
              {
                amiAlias: "amiAlias_example",
                apiType: "apiType_example",
                compatibleServices: [
                  "compatibleServices_example",
                ],
                endpoints: [
                  {
                    authorizationTypes: [
                      "authorizationTypes_example",
                    ],
                    endpointUrl: "endpointUrl_example",
                    integrationProtocols: [
                      {
                        type: "type_example",
                        usageInstructions: "usageInstructions_example",
                      },
                    ],
                    schemas: [
                      {
                        schemaUrl: "schemaUrl_example",
                        type: "type_example",
                      },
                    ],
                  },
                ],
                fulfillmentUrl: "fulfillmentUrl_example",
                id: "id_example",
                quickLaunchEnabled: true,
                recommendations: {},
                shortDescription: "shortDescription_example",
                sourceId: "sourceId_example",
                title: "title_example",
                type: "type_example",
                usageInstructions: "usageInstructions_example",
                visibility: "visibility_example",
              },
            ],
            id: "id_example",
            releaseNotes: "releaseNotes_example",
            versionTitle: "versionTitle_example",
          },
        ],
        dataFeedProductId: "dataFeedProductId_example",
        deliveryOptionType: "deliveryOptionType_example",
        deliveryOptionUsageInstructions: "deliveryOptionUsageInstructions_example",
        listingId: "listingId_example",
        productId: "productId_example",
      },
      awsServiceIntegratedProduct: ,
      awsSnsSubscriptions: [
        {
          endpoint: "endpoint_example",
          protocol: "protocol_example",
          status: "UNKNOWN",
          subscriptionArn: "subscriptionArn_example",
          topicArn: "topicArn_example",
        },
      ],
      azureProduct: {
        availabilities: [
          {
            emailAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            enterpriseLicensing: "enterpriseLicensing_example",
            id: "id_example",
            resourceType: "resourceType_example",
            subscriptionAudiences: [
              {
                description: "description_example",
                id: "id_example",
              },
            ],
            visibility: "visibility_example",
          },
        ],
        branches: [
          {
            currentDraftInstanceID: "currentDraftInstanceID_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            module: "module_example",
            resourceType: "resourceType_example",
            type: "type_example",
            variantID: "variantID_example",
          },
        ],
        externalIDs: [
          {
            type: "type_example",
            value: "value_example",
          },
        ],
        id: "id_example",
        isModularPublishing: true,
        listings: [
          {
            accessInformation: "accessInformation_example",
            assets: [
              {
                description: "description_example",
                fileName: "fileName_example",
                fileSasUri: "fileSasUri_example",
                friendlyName: "friendlyName_example",
                id: "id_example",
                order: 1,
                publisherDefinedSasUri: "publisherDefinedSasUri_example",
                resourceType: "ListingAsset",
                state: "PendingUpload",
                type: "type_example",
              },
            ],
            compatibleProducts: [
              "compatibleProducts_example",
            ],
            description: "description_example",
            gettingStartedInstructions: "gettingStartedInstructions_example",
            id: "id_example",
            keywords: [
              "keywords_example",
            ],
            languageCode: "languageCode_example",
            listingContacts: [
              {
                email: "email_example",
                name: "name_example",
                phone: "phone_example",
                type: "CustomerSupport",
                uri: "uri_example",
              },
            ],
            listingUris: [
              {
                displayText: "displayText_example",
                subtype: "subtype_example",
                type: "type_example",
                uri: "uri_example",
              },
            ],
            productDisplayName: "productDisplayName_example",
            publisherName: "publisherName_example",
            resourceType: "AzureListing",
            shortDescription: "shortDescription_example",
            summary: "summary_example",
            title: "title_example",
          },
        ],
        name: "name_example",
        packageConfigurations: [
          {
            azureActiveDirectoryApplicationID: "azureActiveDirectoryApplicationID_example",
            azureActiveDirectoryTenantID: "azureActiveDirectoryTenantID_example",
            connectionWebhook: "connectionWebhook_example",
            id: "id_example",
            landingPageUri: "landingPageUri_example",
            resourceType: "AzureSoftwareAsAServicePackageConfiguration",
          },
        ],
        plans: [
          {
            schema: "schema_example",
            autoActivation: true,
            autoActivationConfiguration: ,
            externalId: "externalId_example",
            id: "id_example",
            lifecycleState: "notAvailable",
            offerPricingType: ,
            plan: "plan_example",
            planName: "planName_example",
            pricing: {
              customMeters: {
                meters: {},
                priceInputOption: "perMarket",
              },
              licenseModel: "byol",
              recurrentPrice: {
                priceInputOption: "perMarket",
                prices: [
                  {
                    billingFrequency: ,
                    billingTerm: {
                      type: "day",
                      value: 3.14,
                    },
                    contractDuration: ,
                    flexibleSchedule: ,
                    paymentOption: {
                      type: "day",
                      value: 3.14,
                    },
                    pricePerPaymentInUsd: 3.14,
                    prices: [
                      {
                        currency: "currency_example",
                        markets: [
                          "markets_example",
                        ],
                        price: 3.14,
                        prices: {},
                      },
                    ],
                    renewalBehavior: "renewToPrivateOffer",
                    renewalBillingFrequency: {
                      type: "day",
                      value: 3.14,
                    },
                    renewalContractDuration: {
                      type: "day",
                      value: 3.14,
                    },
                  },
                ],
                recurrentPriceMode: "flatRate",
                userLimits: {
                  max: 3.14,
                  min: 3.14,
                },
              },
              systemMeterPricing: {
                price: 3.14,
                priceInputOption: "perCore",
                prices: [
                  {
                    currency: "currency_example",
                    markets: [
                      "markets_example",
                    ],
                    price: 3.14,
                    prices: {},
                  },
                ],
              },
            },
            product: "product_example",
            resourceName: "resourceName_example",
            softwareReservation: {
              paymentSchedule: {
                type: "day",
                value: 3.14,
              },
              reservationDuration: {
                type: "day",
                value: 3.14,
              },
              vmPrices: {
                "key": {
                  flexibleSchedule: ,
                  quantity: 3.14,
                  unitPricePerPaymentPeriodInUsd: 3.14,
                },
              },
            },
            subType: "subType_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
            visibility: "visible",
          },
        ],
        properties: [
          {
            additionalCategories: [
              "additionalCategories_example",
            ],
            appVersion: "appVersion_example",
            applicableProducts: [
              "applicableProducts_example",
            ],
            categories: [
              "categories_example",
            ],
            customAmendments: [
              "customAmendments_example",
            ],
            extendedProperties: [
              "extendedProperties_example",
            ],
            globalAmendmentTerms: "globalAmendmentTerms_example",
            hideKeys: [
              "hideKeys_example",
            ],
            id: "id_example",
            industries: [
              "industries_example",
            ],
            leveledCategories: {},
            leveledIndustries: {},
            marketingOnlyChange: true,
            productTags: [
              "productTags_example",
            ],
            resourceType: "resourceType_example",
            submissionVersion: "submissionVersion_example",
            termsOfUse: "termsOfUse_example",
            useEnterpriseContract: true,
          },
        ],
        resourceType: "resourceType_example",
        setup: ,
        submissions: [
          {
            areResourcesReady: true,
            friendlyName: "friendlyName_example",
            id: "id_example",
            pendingUpdateInfo: {
              status: "status_example",
              updateType: "updateType_example",
            },
            publishedTimeInUtc: new Date('1970-01-01T00:00:00.00Z'),
            releaseNumber: 1,
            resourceType: "Submission",
            resources: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            state: "Inprogress",
            subState: "InDraft",
            targets: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            variantResources: [
              {
                resources: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                variantID: "variantID_example",
              },
            ],
          },
        ],
        variants: [
          {
            azureGovernmentCertifications: [
              {
                title: "title_example",
                uri: "uri_example",
                validationResults: [
                  {
                    errorMessage: "errorMessage_example",
                    memberNames: [
                      "memberNames_example",
                    ],
                  },
                ],
              },
            ],
            cloudAvailabilities: [
              "cloudAvailabilities_example",
            ],
            conversionPaths: "conversionPaths_example",
            extendedProperties: [
              {
                type: "type_example",
                value: "value_example",
              },
            ],
            externalID: "externalID_example",
            featureAvailabilities: [
              {
                customMeters: [
                  {
                    displayName: "displayName_example",
                    id: "id_example",
                    includedBaseQuantities: [
                      {
                        isInfinite: true,
                        quantity: 3.14,
                        recurringUnit: "Monthly",
                      },
                    ],
                    isEnabled: true,
                    priceInUsd: 3.14,
                    uniqueID: "uniqueID_example",
                    unitOfMeasure: "unitOfMeasure_example",
                  },
                ],
                id: "id_example",
                isHidden: true,
                marketStates: [
                  {
                    marketCode: "marketCode_example",
                    state: "Disabled",
                  },
                ],
                markets: [
                  {
                    friendlyName: "friendlyName_example",
                    marketCode: "marketCode_example",
                  },
                ],
                priceSchedules: [
                  {
                    dateTimeRange: {
                      endAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                      startAt: {
                        dateTimeInUtc: "dateTimeInUtc_example",
                        localizePerMarket: true,
                      },
                    },
                    friendlyName: "friendlyName_example",
                    isBaseSchedule: true,
                    marketCodes: [
                      "marketCodes_example",
                    ],
                    schedules: [
                      {
                        priceCadence: {
                          type: "Month",
                          value: 1,
                        },
                        pricingModel: "Flat",
                        pricingUnits: [
                          {
                            isUnlimitedUnit: true,
                            lowerUnit: 1,
                            name: "sharedcore",
                            unitType: "unitType_example",
                            upperUnit: 1,
                          },
                        ],
                        retailPrice: {
                          currencyCode: "currencyCode_example",
                          openPrice: 3.14,
                          priceTierID: "priceTierID_example",
                        },
                      },
                    ],
                  },
                ],
                properties: [
                  {
                    type: "type_example",
                    value: "value_example",
                  },
                ],
                resourceType: "resourceType_example",
                subscriptionAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                tenantAudiences: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
                trial: {
                  dateTimeRange: {
                    endAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                    startAt: {
                      dateTimeInUtc: "dateTimeInUtc_example",
                      localizePerMarket: true,
                    },
                  },
                  duration: 1,
                  durationType: "Minute",
                  type: "NoTrial",
                },
                visibility: "Public",
              },
            ],
            friendlyName: "friendlyName_example",
            id: "id_example",
            leadGenID: "leadGenID_example",
            referenceVariantID: "referenceVariantID_example",
            resourceType: "AzureSkuVariant",
            state: "InActive",
            subType: "solution-template",
          },
        ],
      },
      azureProductResource: {
        customerLeads: {
          schema: "schema_example",
          blobLeadConfiguration: {},
          dynamicsLeadConfiguration: {},
          emailLeadConfiguration: {},
          httpsEndpointLeadConfiguration: {},
          id: "id_example",
          leadDestination: "none",
          marketoLeadConfiguration: {},
          product: "product_example",
          resourceName: "resourceName_example",
          salesforceLeadConfiguration: {},
          tableLeadConfiguration: {},
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listing: {
          schema: "schema_example",
          cloudSolutionProviderContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          cloudSolutionProviderMarketingMaterials: "cloudSolutionProviderMarketingMaterials_example",
          description: "description_example",
          engineeringContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          generalLinks: [
            {
              displayText: "displayText_example",
              link: "link_example",
            },
          ],
          gettingStartedInstructions: "gettingStartedInstructions_example",
          gloabalSupportWebsite: "gloabalSupportWebsite_example",
          governmentSupportWebsite: "governmentSupportWebsite_example",
          id: "id_example",
          kind: "azureSaaS",
          languageId: "languageId_example",
          lifecycleState: ,
          privacyPolicyLink: "privacyPolicyLink_example",
          product: "product_example",
          resourceName: "resourceName_example",
          searchKeywords: [
            "searchKeywords_example",
          ],
          searchResultSummary: "searchResultSummary_example",
          shortDescription: "shortDescription_example",
          supportContact: {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            url: "url_example",
          },
          title: "title_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        listingAssets: [
          {
            schema: "schema_example",
            description: "description_example",
            displayOrder: 1,
            fileName: "fileName_example",
            friendlyName: "friendlyName_example",
            id: "id_example",
            kind: "azure",
            languageId: "languageId_example",
            lifecycleState: ,
            listing: "listing_example",
            product: "product_example",
            resourceName: "resourceName_example",
            type: "azureLogoSmall",
            url: "url_example",
            validations: [
              {
                schema: "schema_example",
                code: "businessValidationError",
                level: "informational",
                message: "message_example",
                resourceId: "resourceId_example",
              },
            ],
          },
        ],
        plans: [
          {
            containerTechnicalConfiguration: {
              schema: "schema_example",
              clusterExtensionType: "clusterExtensionType_example",
              cnabReferences: [
                {
                  digest: "digest_example",
                  registryName: "registryName_example",
                  repositoryName: "repositoryName_example",
                  resourceGroupName: "resourceGroupName_example",
                  subscriptionID: "subscriptionID_example",
                  tag: "tag_example",
                  tenantID: "tenantID_example",
                },
              ],
              id: "id_example",
              payloadType: "payloadType_example",
              plan: "plan_example",
              product: "product_example",
            },
            plan: {
              schema: "schema_example",
              alias: "alias_example",
              azureGovernmentCertifications: [
                {
                  link: "link_example",
                  name: "name_example",
                },
              ],
              azureRegions: [
                "azureRegions_example",
              ],
              deprecationSchedule: {
                schema: "schema_example",
                alternative: {
                  plan: {},
                  product: {},
                },
                date: "date_example",
                dateOffset: "dateOffset_example",
                reason: "criticalSecurityIssue",
              },
              displayRank: 1,
              id: "id_example",
              identity: {
                externalId: "externalId_example",
              },
              lifecycleState: "notAvailable",
              product: "product_example",
              resourceName: "resourceName_example",
              subtype: "managedApplication",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            planListing: {
              schema: "schema_example",
              description: "description_example",
              id: "id_example",
              kind: "azureVM-plan",
              languageId: "languageId_example",
              lifecycleState: "notAvailable",
              name: "name_example",
              plan: "plan_example",
              product: "product_example",
              resourceName: "resourceName_example",
              summary: "summary_example",
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
            },
            priceAndAvailabilityPlan: {
              schema: "schema_example",
              audience: "public",
              billingTag: "billingTag_example",
              id: "id_example",
              markets: [
                "markets_example",
              ],
              meterDefine: "meterDefine_example",
              plan: "plan_example",
              pricing: {
                corePricing: {
                  price: 3.14,
                  priceInputOption: "free",
                  pricePerCore: 3.14,
                  pricePerCoreSize: {},
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
                customMeters: {
                  meters: {
                    "key": {
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      includedQuantities: [
                        {
                          billingTerm: {
                            type: "day",
                            value: 3.14,
                          },
                          contractDuration: {
                            type: "day",
                            value: 3.14,
                          },
                          isInfinite: true,
                          quantity: 3.14,
                        },
                      ],
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                    },
                  },
                  priceInputOption: "perMarket",
                },
                licenseModel: "byol",
                recurrentPrice: {
                  priceInputOption: "perMarket",
                  prices: [
                    {
                      billingFrequency: ,
                      billingTerm: {
                        type: "day",
                        value: 3.14,
                      },
                      contractDuration: ,
                      flexibleSchedule: ,
                      paymentOption: {
                        type: "day",
                        value: 3.14,
                      },
                      pricePerPaymentInUsd: 3.14,
                      prices: [
                        {
                          currency: "currency_example",
                          markets: [
                            "markets_example",
                          ],
                          price: 3.14,
                          prices: {},
                        },
                      ],
                      renewalBehavior: "renewToPrivateOffer",
                      renewalBillingFrequency: {
                        type: "day",
                        value: 3.14,
                      },
                      renewalContractDuration: {
                        type: "day",
                        value: 3.14,
                      },
                    },
                  ],
                  recurrentPriceMode: "flatRate",
                  userLimits: {
                    max: 3.14,
                    min: 3.14,
                  },
                },
                systemMeterPricing: {
                  price: 3.14,
                  priceInputOption: "perCore",
                  prices: [
                    {
                      currency: "currency_example",
                      markets: [
                        "markets_example",
                      ],
                      price: 3.14,
                      prices: {},
                    },
                  ],
                },
              },
              privateAudiences: [
                {
                  id: "id_example",
                  label: "label_example",
                  type: "none",
                },
              ],
              product: "product_example",
              resourceName: "resourceName_example",
              softwareReservation: [
                {
                  percentageSave: 3.14,
                  term: 3.14,
                  type: "month",
                },
              ],
              trial: {
                type: "day",
                value: 3.14,
              },
              validations: [
                {
                  schema: "schema_example",
                  code: "businessValidationError",
                  level: "informational",
                  message: "message_example",
                  resourceId: "resourceId_example",
                },
              ],
              visibility: "visible",
            },
            vmTechnicalConfiguration: {
              schema: "schema_example",
              id: "id_example",
              plan: "plan_example",
              product: "product_example",
              skus: [
                {
                  imageType: "imageType_example",
                  securityType: [
                    "securityType_example",
                  ],
                  skuId: "skuId_example",
                },
              ],
            },
          },
        ],
        priceAndAvailabilityCustomMeter: {
          schema: "schema_example",
          customMeters: {
            "key": {
              displayName: "displayName_example",
              price: 3.14,
              unitOfMeasure: "unitOfMeasure_example",
            },
          },
          id: "id_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        priceAndAvailabilityOffer: {
          schema: "schema_example",
          id: "id_example",
          previewAudiences: [
            {
              id: "id_example",
              label: "label_example",
              type: "none",
            },
          ],
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        product: {
          schema: "schema_example",
          alias: "alias_example",
          id: "id_example",
          identity: {
            externalId: "externalId_example",
          },
          lifecycleState: "notAvailable",
          productGroup: "productGroup_example",
          resourceName: "resourceName_example",
          type: "azureApplication",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        property: {
          schema: "schema_example",
          appVersion: "appVersion_example",
          categories: {
            "key": [
              "key_example",
            ],
          },
          cloudIndustries: {
            "key": [
              "key_example",
            ],
          },
          customAmendments: [
            {
              tenants: {
                manualEntries: [
                  {
                    description: "description_example",
                    id: "id_example",
                  },
                ],
              },
              terms: "terms_example",
            },
          ],
          id: "id_example",
          industries: {
            "key": [
              "key_example",
            ],
          },
          kind: "azureSaaS",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          standardContractAmendment: "standardContractAmendment_example",
          termsConditions: "custom",
          termsOfUse: "termsOfUse_example",
          termsOfUseUrl: "termsOfUseUrl_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        reseller: {
          schema: "schema_example",
          audiences: [
            {
              description: "description_example",
              resourceId: "resourceId_example",
              type: "subscription",
            },
          ],
          id: "id_example",
          product: "product_example",
          resellerChannelState: "resellerChannelState_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        setup: {
          schema: "schema_example",
          accessUrl: "accessUrl_example",
          callToAction: "free",
          id: "id_example",
          product: "product_example",
          requireLicenseForInstall: true,
          resourceName: "resourceName_example",
          sellThroughMicrosoft: true,
          useMicrosoftLicenseManagementService: true,
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        submission: {
          schema: "schema_example",
          created: "created_example",
          deprecationSchedule: {
            schema: "schema_example",
            alternative: {
              plan: {},
              product: {},
            },
            date: "date_example",
            dateOffset: "dateOffset_example",
            reason: "criticalSecurityIssue",
          },
          id: "id_example",
          lifecycleState: "notAvailable",
          product: "product_example",
          resourceName: "resourceName_example",
          result: "succeeded",
          status: "notStarted",
          target: {
            targetId: "targetId_example",
            targetType: "flight",
          },
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
        technicalConfiguration: {
          schema: "schema_example",
          azureAdAppId: "azureAdAppId_example",
          azureAdTenantId: "azureAdTenantId_example",
          connectionWebhook: "connectionWebhook_example",
          id: "id_example",
          landingPageUrl: "landingPageUrl_example",
          product: "product_example",
          resourceName: "resourceName_example",
          validations: [
            {
              schema: "schema_example",
              code: "businessValidationError",
              level: "informational",
              message: "message_example",
              resourceId: "resourceId_example",
            },
          ],
        },
      },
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
      companyID: "companyID_example",
      currency: "currency_example",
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
      eulaType: ,
      eulaUrl: "eulaUrl_example",
      gcpProduct: {
        createTime: new Date('1970-01-01T00:00:00.00Z'),
        derivedDiscoveryState: {
          accessState: "ALLUSERS_ACCESSIBLE",
          searchState: "ADMIN_OVERRIDE_UNSEARCHABLE",
        },
        id: "id_example",
        lastPublishTime: new Date('1970-01-01T00:00:00.00Z'),
        listingSpec: {
          externalAccountSpec: {
            loginUri: "loginUri_example",
            signupUri: "signupUri_example",
            singleSignOnUri: "singleSignOnUri_example",
          },
          listingType: "BillingIntegratedManagedService",
          marketingSpec: {
            description: "description_example",
            displayNames: [
              "displayNames_example",
            ],
            documentationSpecs: [
              {
                description: "description_example",
                title: "title_example",
                uri: "uri_example",
              },
            ],
            eulaUrl: "eulaUrl_example",
            externalLicenseSpecs: [
              {
                description: "description_example",
                uri: "uri_example",
              },
            ],
            externalMarketingUrl: "externalMarketingUrl_example",
            icon: "icon_example",
            searchCategories: [
              "searchCategories_example",
            ],
            searchDescription: "searchDescription_example",
            searchKeywords: [
              "searchKeywords_example",
            ],
            signupUri: "signupUri_example",
            supportSpec: {
              description: "description_example",
              email: "email_example",
              uri: "uri_example",
            },
            tagLine: "tagLine_example",
            title: "title_example",
          },
          purchaseSpec: {
            features: [
              {
                description: "description_example",
                name: "name_example",
                title: "title_example",
              },
            ],
            metrics: [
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
            purchaseOptionSpecs: [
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
          },
          termsSpec: {
            eulaUri: "eulaUri_example",
            inlineEula: {},
            standardEula: {},
          },
        },
        marketplace: "marketplaces/google-cloud",
        name: "name_example",
        revisionCreateTime: new Date('1970-01-01T00:00:00.00Z'),
        revisionId: "revisionId_example",
        service: "service_example",
        serviceConfig: {
          billing: {
            metrics: [
              "metrics_example",
            ],
          },
          metrics: [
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
          name: "name_example",
          producerProjectId: "producerProjectId_example",
          title: "title_example",
        },
        standardOffers: [
          {
            effectiveTime: new Date('1970-01-01T00:00:00.00Z'),
            expireTime: new Date('1970-01-01T00:00:00.00Z'),
            name: "name_example",
            serviceLevel: "serviceLevel_example",
            title: "title_example",
          },
        ],
        validationSummary: ,
      },
      oracleProduct: {
        headline: "headline_example",
        iconURL: "iconURL_example",
        keywords: "keywords_example",
        lifecycleState: "lifecycleState_example",
        listingID: "listingID_example",
        listingRevisionID: "listingRevisionID_example",
        listingRevisionStatus: "listingRevisionStatus_example",
        listingType: "listingType_example",
        longDescription: "longDescription_example",
        name: "name_example",
        packageType: "packageType_example",
        pricingPlans: [
          {
            billingFrequency: "billingFrequency_example",
            description: "description_example",
            dimensions: [
              {
                billingFrequency: "billingFrequency_example",
                description: "description_example",
                includedQuantity: 3.14,
                metricType: "metricType_example",
                name: "name_example",
                rates: [
                  {
                    currency: "currency_example",
                    rate: 3.14,
                  },
                ],
              },
            ],
            name: "name_example",
            planDuration: "planDuration_example",
            planType: "planType_example",
            rates: [
              {
                currency: "currency_example",
                rate: 3.14,
              },
            ],
          },
        ],
        pricingType: "pricingType_example",
        shortDescription: "shortDescription_example",
        supportContacts: [
          {
            email: "email_example",
            name: "name_example",
            phone: "phone_example",
            subject: "subject_example",
          },
        ],
        supportLinks: [
          {
            name: "name_example",
            url: "url_example",
          },
        ],
        tagline: "tagline_example",
        usageInformation: "usageInformation_example",
        version: ,
      },
      pendingSubmission: ,
      refundCancellationPolicy: "refundCancellationPolicy_example",
      sellerNotes: "sellerNotes_example",
      snowflakeProduct: {
        additionalRegions: "additionalRegions_example",
        applicationPackageName: "applicationPackageName_example",
        attachedShare: "attachedShare_example",
        autofulfillment: true,
        comment: "comment_example",
        createdOn: new Date('1970-01-01T00:00:00.00Z'),
        customizedContactInfo: "customizedContactInfo_example",
        defaultPricingPlan: {
          allowEarlyAccess: true,
          baseFee: 3.14,
          billingDuration: 1,
          currency: "currency_example",
          freeUnitKind: "freeUnitKind_example",
          freeUnits: 3.14,
          installmentSchedule: {
            defaultInstallmentAmount: 3.14,
            installmentDuration: 3.14,
            overriddenInstallments: [
              {
                installmentAmount: 3.14,
                installmentNumber: 3.14,
              },
            ],
          },
          isAutoRenewable: true,
          maxFee: 3.14,
          paymentType: "paymentType_example",
          trialUsageLimit: 3.14,
          trialUsageUnit: "trialUsageUnit_example",
          type: "type_example",
          usageUnitKind: "usageUnitKind_example",
          usageUnitPrice: 3.14,
        },
        detailedTargetAccounts: [
          {
            accountIdentifier: "accountIdentifier_example",
            companyName: "companyName_example",
          },
        ],
        distribution: "distribution_example",
        evaluationPlan: "evaluationPlan_example",
        firstPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        flags: "flags_example",
        fulfillmentType: "fulfillmentType_example",
        globalName: "globalName_example",
        isMountlessQueryable: true,
        lastApprovedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastPublishedOn: new Date('1970-01-01T00:00:00.00Z'),
        lastSubmittedOn: new Date('1970-01-01T00:00:00.00Z'),
        listingType: "listingType_example",
        metadata: {
          areTermsProvidedOffline: true,
          businessNeeds: {},
          description: "description_example",
          hasFreeSampleData: true,
          isWithStandardTerms: true,
          paidAttributes: {},
          share: "share_example",
          title: "title_example",
          usage: {},
        },
        monetizationVersion: "monetizationVersion_example",
        name: "name_example",
        pricingPlans: [
          {
            baseFee: 3.14,
            billingDurationMonths: "0",
            comment: "comment_example",
            contractDurationMonths: "0",
            contractType: "contractType_example",
            currency: "currency_example",
            displayName: "displayName_example",
            metadata: {
              "key": "key_example",
            },
            name: "name_example",
            pricingModel: "pricingModel_example",
            salesMotion: "salesMotion_example",
            state: "state_example",
            updatedOn: new Date('1970-01-01T00:00:00.00Z'),
            usageDetails: {
              freeUnitKind: "freeUnitKind_example",
              freeUnits: 3.14,
              maxFee: 3.14,
              providerUsageCharges: [
                {
                  description: "description_example",
                  name: "name_example",
                  pricePerUnit: 3.14,
                  unit: "unit_example",
                },
              ],
              usageUnitKind: "usageUnitKind_example",
              usageUnitPrice: 3.14,
            },
            visibility: "visibility_example",
          },
        ],
        _private: true,
        productTypes: [
          {
            isAddon: true,
            type: "type_example",
          },
        ],
        profileName: "profileName_example",
        publishOnApproval: true,
        regions: "regions_example",
        rejectedOn: new Date('1970-01-01T00:00:00.00Z'),
        rejectedReason: "rejectedReason_example",
        replicationSchedule: "replicationSchedule_example",
        retiredOn: new Date('1970-01-01T00:00:00.00Z'),
        scheduledDropTime: new Date('1970-01-01T00:00:00.00Z'),
        shareType: "shareType_example",
        state: "state_example",
        targetAccounts: "targetAccounts_example",
        trialDetails: {
          description: "description_example",
          trialTimeLimit: 3.14,
          trialType: "trialType_example",
        },
        unpublishedByAdminReason: "unpublishedByAdminReason_example",
        updatedOn: new Date('1970-01-01T00:00:00.00Z'),
      },
      stripeProduct: {
        active: true,
        created: 1,
        description: "description_example",
        id: "id_example",
        images: [
          "images_example",
        ],
        livemode: true,
        marketingFeatures: [
          {
            name: "name_example",
          },
        ],
        metadata: {
          "key": "key_example",
        },
        name: "name_example",
        object: "object_example",
        packageDimensions: ,
        shippable: true,
        statementDescriptor: "statementDescriptor_example",
        taxCode: {},
        unitLabel: "unitLabel_example",
        updated: 1,
        url: "url_example",
      },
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
    organizationID: "organizationID_example",
    partner: "",
    partnerID: "partnerID_example",
    productType: "UNKNOWN",
    sellerID: "sellerID_example",
    service: "DEFAULT",
    status: "status_example",
  },
};

const data = await apiInstance.updateProductPricing(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **WorkloadProduct**| the product with updated pricing |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined


### Return type

**WorkloadProduct**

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

# **updateProductTargeting**
> OperationExecutionDetails updateProductTargeting(data)

Replace the buyer AWS accounts allowlisted to view and subscribe to a Limited-visibility AWS SaaS listing. buyerAwsAccountIds is required and is the complete allowlist: accounts not in it are removed, and an explicit empty array clears every account the seller added. Supported for AWS SaaS listings only, and only while the listing is still Limited. AWS keeps no allowlist for professional services listings, and AMI, container and machine-learning listings are not supported yet. The change is applied asynchronously; the product is marked PENDING_UPDATE and the workflow writes the terminal status.

### Example


```typescript
import { createConfiguration, ProductApi } from '';
import type { ProductApiUpdateProductTargetingRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ProductApi(configuration);

const request: ProductApiUpdateProductTargetingRequest = {
    // Organization ID
  orgId: "orgId_example",
    // Product ID
  productId: "productId_example",
    // the complete buyer allowlist
  data: {
    buyerAwsAccountIds: [
      "buyerAwsAccountIds_example",
    ],
  },
};

const data = await apiInstance.updateProductTargeting(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **data** | **UpdateProductTargetingRequest**| the complete buyer allowlist |
 **orgId** | [**string**] | Organization ID | defaults to undefined
 **productId** | [**string**] | Product ID | defaults to undefined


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
**200** | OK |  -  |
**400** | Bad request error |  -  |
**409** | An update to this product is already in progress |  -  |
**500** | Internal server error |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


