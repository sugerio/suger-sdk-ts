import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions, mergeConfiguration } from '../configuration'
import type { Middleware } from '../middleware';
import { Observable, of, from } from '../rxjsStub';
import {mergeMap, map} from  '../rxjsStub';
import { AIBillingConfig } from '../models/AIBillingConfig';
import { AIBillingDisabledReason } from '../models/AIBillingDisabledReason';
import { AIConfig } from '../models/AIConfig';
import { AIUsageRecord } from '../models/AIUsageRecord';
import { AccountFieldMapping } from '../models/AccountFieldMapping';
import { AccountInfo } from '../models/AccountInfo';
import { AceEventBridgeEvent } from '../models/AceEventBridgeEvent';
import { AceEventBridgeEventDetail } from '../models/AceEventBridgeEventDetail';
import { AceEventEngagementInvitation } from '../models/AceEventEngagementInvitation';
import { AceEventOpportunity } from '../models/AceEventOpportunity';
import { AceOpportunity } from '../models/AceOpportunity';
import { AddEntitlementCreditParams } from '../models/AddEntitlementCreditParams';
import { AddEntitlementCreditResponse } from '../models/AddEntitlementCreditResponse';
import { AdyenBuyer } from '../models/AdyenBuyer';
import { AggregatedMeteringUsageRecord } from '../models/AggregatedMeteringUsageRecord';
import { AlibabaMarketplaceAction } from '../models/AlibabaMarketplaceAction';
import { AlibabaMarketplaceEvent } from '../models/AlibabaMarketplaceEvent';
import { AlibabaMarketplaceProduct } from '../models/AlibabaMarketplaceProduct';
import { AlibabaMarketplaceProductExtra } from '../models/AlibabaMarketplaceProductExtra';
import { AlibabaMarketplaceProductExtras } from '../models/AlibabaMarketplaceProductExtras';
import { AlibabaMarketplaceProductShopInfo } from '../models/AlibabaMarketplaceProductShopInfo';
import { AlibabaMarketplaceProductShopInfoTelephones } from '../models/AlibabaMarketplaceProductShopInfoTelephones';
import { AlibabaMarketplaceProductShopInfoWangWang } from '../models/AlibabaMarketplaceProductShopInfoWangWang';
import { AlibabaMarketplaceProductShopInfoWangWangs } from '../models/AlibabaMarketplaceProductShopInfoWangWangs';
import { AlibabaMarketplaceProductSku } from '../models/AlibabaMarketplaceProductSku';
import { AlibabaMarketplaceProductSkuModule } from '../models/AlibabaMarketplaceProductSkuModule';
import { AlibabaMarketplaceProductSkuModuleProperties } from '../models/AlibabaMarketplaceProductSkuModuleProperties';
import { AlibabaMarketplaceProductSkuModuleProperty } from '../models/AlibabaMarketplaceProductSkuModuleProperty';
import { AlibabaMarketplaceProductSkuModulePropertyValue } from '../models/AlibabaMarketplaceProductSkuModulePropertyValue';
import { AlibabaMarketplaceProductSkuModulePropertyValues } from '../models/AlibabaMarketplaceProductSkuModulePropertyValues';
import { AlibabaMarketplaceProductSkuModules } from '../models/AlibabaMarketplaceProductSkuModules';
import { AlibabaMarketplaceProductSkuOrderPeriod } from '../models/AlibabaMarketplaceProductSkuOrderPeriod';
import { AlibabaMarketplaceProductSkuOrderPeriods } from '../models/AlibabaMarketplaceProductSkuOrderPeriods';
import { AlibabaMarketplaceProductSkus } from '../models/AlibabaMarketplaceProductSkus';
import { AllowedAIIntegration } from '../models/AllowedAIIntegration';
import { ApprovalInfo } from '../models/ApprovalInfo';
import { ApprovalStatus } from '../models/ApprovalStatus';
import { AttachFundingApplicationFileRequest } from '../models/AttachFundingApplicationFileRequest';
import { AuditingEvent } from '../models/AuditingEvent';
import { AuditingEventPriority } from '../models/AuditingEventPriority';
import { AuthProvider } from '../models/AuthProvider';
import { AwsAccountIdentifier } from '../models/AwsAccountIdentifier';
import { AwsBillingAdjustmentInfo } from '../models/AwsBillingAdjustmentInfo';
import { AwsBuyerContact } from '../models/AwsBuyerContact';
import { AwsBuyerContactResult } from '../models/AwsBuyerContactResult';
import { AwsChannelPartner } from '../models/AwsChannelPartner';
import { AwsEndTimeBehavior } from '../models/AwsEndTimeBehavior';
import { AwsInvoice } from '../models/AwsInvoice';
import { AwsInvoiceLineItemDetail } from '../models/AwsInvoiceLineItemDetail';
import { AwsInvoiceLineItems } from '../models/AwsInvoiceLineItems';
import { AwsInvoiceLinkedAccountAllocation } from '../models/AwsInvoiceLinkedAccountAllocation';
import { AwsMarketplaceAgreementStatus } from '../models/AwsMarketplaceAgreementStatus';
import { AwsMarketplaceAgreementV2 } from '../models/AwsMarketplaceAgreementV2';
import { AwsMarketplaceBuyerAccount } from '../models/AwsMarketplaceBuyerAccount';
import { AwsMarketplaceCatalogConstraintsEnum } from '../models/AwsMarketplaceCatalogConstraintsEnum';
import { AwsMarketplaceCatalogLegalTermDocument } from '../models/AwsMarketplaceCatalogLegalTermDocument';
import { AwsMarketplaceCatalogLegalTermDocumentType } from '../models/AwsMarketplaceCatalogLegalTermDocumentType';
import { AwsMarketplaceCatalogPricingModel } from '../models/AwsMarketplaceCatalogPricingModel';
import { AwsMarketplaceCatalogPricingTermRateCard } from '../models/AwsMarketplaceCatalogPricingTermRateCard';
import { AwsMarketplaceCatalogPricingTermRateCardItem } from '../models/AwsMarketplaceCatalogPricingTermRateCardItem';
import { AwsMarketplaceCatalogPricingTermRateCardSelector } from '../models/AwsMarketplaceCatalogPricingTermRateCardSelector';
import { AwsMarketplaceCatalogRegionalPrice } from '../models/AwsMarketplaceCatalogRegionalPrice';
import { AwsMarketplaceCppoDiscountType } from '../models/AwsMarketplaceCppoDiscountType';
import { AwsMarketplaceCppoDurationType } from '../models/AwsMarketplaceCppoDurationType';
import { AwsMarketplaceCppoOpportunity } from '../models/AwsMarketplaceCppoOpportunity';
import { AwsMarketplaceCppoOpportunityNegativeTargeting } from '../models/AwsMarketplaceCppoOpportunityNegativeTargeting';
import { AwsMarketplaceCppoOpportunityOfferDetails } from '../models/AwsMarketplaceCppoOpportunityOfferDetails';
import { AwsMarketplaceCppoOpportunityPaymentSchedule } from '../models/AwsMarketplaceCppoOpportunityPaymentSchedule';
import { AwsMarketplaceCppoOpportunityPositiveTargeting } from '../models/AwsMarketplaceCppoOpportunityPositiveTargeting';
import { AwsMarketplaceCppoOpportunityRule } from '../models/AwsMarketplaceCppoOpportunityRule';
import { AwsMarketplaceCppoOpportunityRuleType } from '../models/AwsMarketplaceCppoOpportunityRuleType';
import { AwsMarketplaceCppoOpportunityTerm } from '../models/AwsMarketplaceCppoOpportunityTerm';
import { AwsMarketplaceCppoOpportunityTermType } from '../models/AwsMarketplaceCppoOpportunityTermType';
import { AwsMarketplaceCppoOpportunityUpfrontPriceGrant } from '../models/AwsMarketplaceCppoOpportunityUpfrontPriceGrant';
import { AwsMarketplaceEvent } from '../models/AwsMarketplaceEvent';
import { AwsMarketplaceEventBridgeEndTimeBehavior } from '../models/AwsMarketplaceEventBridgeEndTimeBehavior';
import { AwsMarketplaceEventBridgeEvent } from '../models/AwsMarketplaceEventBridgeEvent';
import { AwsMarketplaceEventBridgeEventAccount } from '../models/AwsMarketplaceEventBridgeEventAccount';
import { AwsMarketplaceEventBridgeEventAgreement } from '../models/AwsMarketplaceEventBridgeEventAgreement';
import { AwsMarketplaceEventBridgeEventDetail } from '../models/AwsMarketplaceEventBridgeEventDetail';
import { AwsMarketplaceEventBridgeEventLicense } from '../models/AwsMarketplaceEventBridgeEventLicense';
import { AwsMarketplaceEventBridgeEventOffer } from '../models/AwsMarketplaceEventBridgeEventOffer';
import { AwsMarketplaceEventBridgeEventProduct } from '../models/AwsMarketplaceEventBridgeEventProduct';
import { AwsMarketplaceEventBridgeEventRenewalSummary } from '../models/AwsMarketplaceEventBridgeEventRenewalSummary';
import { AwsMarketplaceEventBridgeEventResaleAuthorization } from '../models/AwsMarketplaceEventBridgeEventResaleAuthorization';
import { AwsMarketplaceMeteringBatchMeterUsageInput } from '../models/AwsMarketplaceMeteringBatchMeterUsageInput';
import { AwsMarketplaceMeteringTag } from '../models/AwsMarketplaceMeteringTag';
import { AwsMarketplaceMeteringUsageAllocation } from '../models/AwsMarketplaceMeteringUsageAllocation';
import { AwsMarketplaceMeteringUsageRecord } from '../models/AwsMarketplaceMeteringUsageRecord';
import { AwsMarketplaceNetPaymentTerm } from '../models/AwsMarketplaceNetPaymentTerm';
import { AwsMarketplacePreExistingAgreement } from '../models/AwsMarketplacePreExistingAgreement';
import { AwsMarketplaceProductVisibility } from '../models/AwsMarketplaceProductVisibility';
import { AwsMarketplacePurchaseConstraints } from '../models/AwsMarketplacePurchaseConstraints';
import { AwsMarketplaceResellerRole } from '../models/AwsMarketplaceResellerRole';
import { AwsMcpRecommendationAction } from '../models/AwsMcpRecommendationAction';
import { AwsPaymentTransaction } from '../models/AwsPaymentTransaction';
import { AwsPercentageRange } from '../models/AwsPercentageRange';
import { AwsProduct } from '../models/AwsProduct';
import { AwsProductAdditionalResource } from '../models/AwsProductAdditionalResource';
import { AwsProductDeliveryOption } from '../models/AwsProductDeliveryOption';
import { AwsProductDeliveryOptionApiEndpoint } from '../models/AwsProductDeliveryOptionApiEndpoint';
import { AwsProductDeliveryOptionApiEndpointIntegrationProtocol } from '../models/AwsProductDeliveryOptionApiEndpointIntegrationProtocol';
import { AwsProductDeliveryOptionApiEndpointSchema } from '../models/AwsProductDeliveryOptionApiEndpointSchema';
import { AwsProductDescription } from '../models/AwsProductDescription';
import { AwsProductDimension } from '../models/AwsProductDimension';
import { AwsProductPositiveTargeting } from '../models/AwsProductPositiveTargeting';
import { AwsProductPromotionalResources } from '../models/AwsProductPromotionalResources';
import { AwsProductRepository } from '../models/AwsProductRepository';
import { AwsProductSignatureVerificationKey } from '../models/AwsProductSignatureVerificationKey';
import { AwsProductSupportInformation } from '../models/AwsProductSupportInformation';
import { AwsProductTargeting } from '../models/AwsProductTargeting';
import { AwsProductVersion } from '../models/AwsProductVersion';
import { AwsProductVideo } from '../models/AwsProductVideo';
import { AwsRenewalAdjustUpliftInput } from '../models/AwsRenewalAdjustUpliftInput';
import { AwsRenewalAdjustedUplift } from '../models/AwsRenewalAdjustedUplift';
import { AwsRenewalOfferType } from '../models/AwsRenewalOfferType';
import { AwsRenewalPriceIncrease } from '../models/AwsRenewalPriceIncrease';
import { AwsRenewalScheduleEntry } from '../models/AwsRenewalScheduleEntry';
import { AwsRenewalSummary } from '../models/AwsRenewalSummary';
import { AwsRenewalTerm } from '../models/AwsRenewalTerm';
import { AwsRenewalTermConfiguration } from '../models/AwsRenewalTermConfiguration';
import { AwsRenewalTermTemplate } from '../models/AwsRenewalTermTemplate';
import { AwsSnsSubscription } from '../models/AwsSnsSubscription';
import { AwsSnsSubscriptionStatus } from '../models/AwsSnsSubscriptionStatus';
import { AzureADIdentifier } from '../models/AzureADIdentifier';
import { AzureAudience } from '../models/AzureAudience';
import { AzureCommercialMarketplaceSetup } from '../models/AzureCommercialMarketplaceSetup';
import { AzureGovernmentCertification } from '../models/AzureGovernmentCertification';
import { AzureIncludedBaseQuantity } from '../models/AzureIncludedBaseQuantity';
import { AzureListingContact } from '../models/AzureListingContact';
import { AzureListingUri } from '../models/AzureListingUri';
import { AzureLocalizedDateTime } from '../models/AzureLocalizedDateTime';
import { AzureLocalizedTimeRange } from '../models/AzureLocalizedTimeRange';
import { AzureMarket } from '../models/AzureMarket';
import { AzureMarketState } from '../models/AzureMarketState';
import { AzureMarketplaceCnabReference } from '../models/AzureMarketplaceCnabReference';
import { AzureMarketplaceContact } from '../models/AzureMarketplaceContact';
import { AzureMarketplaceContainerPlanTechnicalConfiguration } from '../models/AzureMarketplaceContainerPlanTechnicalConfiguration';
import { AzureMarketplaceCustomAmendment } from '../models/AzureMarketplaceCustomAmendment';
import { AzureMarketplaceCustomAmendmentTenant } from '../models/AzureMarketplaceCustomAmendmentTenant';
import { AzureMarketplaceCustomAmendmentTenantManualEntry } from '../models/AzureMarketplaceCustomAmendmentTenantManualEntry';
import { AzureMarketplaceCustomerLeads } from '../models/AzureMarketplaceCustomerLeads';
import { AzureMarketplaceDeprecationSchedule } from '../models/AzureMarketplaceDeprecationSchedule';
import { AzureMarketplaceDeprecationScheduleAlternative } from '../models/AzureMarketplaceDeprecationScheduleAlternative';
import { AzureMarketplaceEvent } from '../models/AzureMarketplaceEvent';
import { AzureMarketplaceEventAction } from '../models/AzureMarketplaceEventAction';
import { AzureMarketplaceGeneralLink } from '../models/AzureMarketplaceGeneralLink';
import { AzureMarketplaceGovernmentCertification } from '../models/AzureMarketplaceGovernmentCertification';
import { AzureMarketplaceIdentity } from '../models/AzureMarketplaceIdentity';
import { AzureMarketplaceListing } from '../models/AzureMarketplaceListing';
import { AzureMarketplaceListingAsset } from '../models/AzureMarketplaceListingAsset';
import { AzureMarketplaceListingAssetType } from '../models/AzureMarketplaceListingAssetType';
import { AzureMarketplaceMeteringBatchUsageEvent } from '../models/AzureMarketplaceMeteringBatchUsageEvent';
import { AzureMarketplaceMeteringUsageEvent } from '../models/AzureMarketplaceMeteringUsageEvent';
import { AzureMarketplaceOfferPricingType } from '../models/AzureMarketplaceOfferPricingType';
import { AzureMarketplacePlan } from '../models/AzureMarketplacePlan';
import { AzureMarketplacePlanListing } from '../models/AzureMarketplacePlanListing';
import { AzureMarketplacePlanResource } from '../models/AzureMarketplacePlanResource';
import { AzureMarketplacePreviewAudience } from '../models/AzureMarketplacePreviewAudience';
import { AzureMarketplacePrice } from '../models/AzureMarketplacePrice';
import { AzureMarketplacePriceAndAvailabilityAudience } from '../models/AzureMarketplacePriceAndAvailabilityAudience';
import { AzureMarketplacePriceAndAvailabilityCorePrice } from '../models/AzureMarketplacePriceAndAvailabilityCorePrice';
import { AzureMarketplacePriceAndAvailabilityCustomMeter } from '../models/AzureMarketplacePriceAndAvailabilityCustomMeter';
import { AzureMarketplacePriceAndAvailabilityCustomMeterItem } from '../models/AzureMarketplacePriceAndAvailabilityCustomMeterItem';
import { AzureMarketplacePriceAndAvailabilityCustomMeterPrice } from '../models/AzureMarketplacePriceAndAvailabilityCustomMeterPrice';
import { AzureMarketplacePriceAndAvailabilityCustomMeterPriceIncludedQuantityItem } from '../models/AzureMarketplacePriceAndAvailabilityCustomMeterPriceIncludedQuantityItem';
import { AzureMarketplacePriceAndAvailabilityCustomMeterPriceMeterItem } from '../models/AzureMarketplacePriceAndAvailabilityCustomMeterPriceMeterItem';
import { AzureMarketplacePriceAndAvailabilityOffer } from '../models/AzureMarketplacePriceAndAvailabilityOffer';
import { AzureMarketplacePriceAndAvailabilityPlan } from '../models/AzureMarketplacePriceAndAvailabilityPlan';
import { AzureMarketplacePriceAndAvailabilityPrice } from '../models/AzureMarketplacePriceAndAvailabilityPrice';
import { AzureMarketplacePriceAndAvailabilityPrivateOfferCustomMeters } from '../models/AzureMarketplacePriceAndAvailabilityPrivateOfferCustomMeters';
import { AzureMarketplacePriceAndAvailabilityPrivateOfferPlan } from '../models/AzureMarketplacePriceAndAvailabilityPrivateOfferPlan';
import { AzureMarketplacePriceAndAvailabilityPrivateOfferPlanSoftwareReservation } from '../models/AzureMarketplacePriceAndAvailabilityPrivateOfferPlanSoftwareReservation';
import { AzureMarketplacePriceAndAvailabilityPrivateOfferPrice } from '../models/AzureMarketplacePriceAndAvailabilityPrivateOfferPrice';
import { AzureMarketplacePriceAndAvailabilityRecurrentPrice } from '../models/AzureMarketplacePriceAndAvailabilityRecurrentPrice';
import { AzureMarketplacePriceAndAvailabilityRecurrentPriceItem } from '../models/AzureMarketplacePriceAndAvailabilityRecurrentPriceItem';
import { AzureMarketplacePriceAndAvailabilityRecurrentPriceUserLimit } from '../models/AzureMarketplacePriceAndAvailabilityRecurrentPriceUserLimit';
import { AzureMarketplacePriceAndAvailabilitySoftwareReservation } from '../models/AzureMarketplacePriceAndAvailabilitySoftwareReservation';
import { AzureMarketplacePriceAndAvailabilitySystemMeterPrice } from '../models/AzureMarketplacePriceAndAvailabilitySystemMeterPrice';
import { AzureMarketplacePriceBillingSchedule } from '../models/AzureMarketplacePriceBillingSchedule';
import { AzureMarketplacePriceFlexibleSchedule } from '../models/AzureMarketplacePriceFlexibleSchedule';
import { AzureMarketplacePriceInitialCharge } from '../models/AzureMarketplacePriceInitialCharge';
import { AzureMarketplacePrivateOffer } from '../models/AzureMarketplacePrivateOffer';
import { AzureMarketplacePrivateOfferAcceptanceLink } from '../models/AzureMarketplacePrivateOfferAcceptanceLink';
import { AzureMarketplacePrivateOfferBeneficiary } from '../models/AzureMarketplacePrivateOfferBeneficiary';
import { AzureMarketplacePrivateOfferBeneficiaryRecipient } from '../models/AzureMarketplacePrivateOfferBeneficiaryRecipient';
import { AzureMarketplacePrivateOfferPartner } from '../models/AzureMarketplacePrivateOfferPartner';
import { AzureMarketplacePrivateOfferPlanAutoActivationConfiguration } from '../models/AzureMarketplacePrivateOfferPlanAutoActivationConfiguration';
import { AzureMarketplacePrivateOfferPricing } from '../models/AzureMarketplacePrivateOfferPricing';
import { AzureMarketplacePrivateOfferPricingNewPlanDetails } from '../models/AzureMarketplacePrivateOfferPricingNewPlanDetails';
import { AzureMarketplacePrivateOfferPromotionReference } from '../models/AzureMarketplacePrivateOfferPromotionReference';
import { AzureMarketplacePrivateOfferState } from '../models/AzureMarketplacePrivateOfferState';
import { AzureMarketplacePrivateOfferSubState } from '../models/AzureMarketplacePrivateOfferSubState';
import { AzureMarketplacePrivateOfferTermsDoc } from '../models/AzureMarketplacePrivateOfferTermsDoc';
import { AzureMarketplacePrivateOfferType } from '../models/AzureMarketplacePrivateOfferType';
import { AzureMarketplaceProduct } from '../models/AzureMarketplaceProduct';
import { AzureMarketplaceProductResource } from '../models/AzureMarketplaceProductResource';
import { AzureMarketplaceProductType } from '../models/AzureMarketplaceProductType';
import { AzureMarketplaceProperty } from '../models/AzureMarketplaceProperty';
import { AzureMarketplaceResaleEnabledOfferAuthorization } from '../models/AzureMarketplaceResaleEnabledOfferAuthorization';
import { AzureMarketplaceResaleEnabledOfferAuthorizationStatus } from '../models/AzureMarketplaceResaleEnabledOfferAuthorizationStatus';
import { AzureMarketplaceReseller } from '../models/AzureMarketplaceReseller';
import { AzureMarketplaceResourceLifecycleState } from '../models/AzureMarketplaceResourceLifecycleState';
import { AzureMarketplaceResourceTarget } from '../models/AzureMarketplaceResourceTarget';
import { AzureMarketplaceSaasTechnicalConfiguration } from '../models/AzureMarketplaceSaasTechnicalConfiguration';
import { AzureMarketplaceSubmission } from '../models/AzureMarketplaceSubmission';
import { AzureMarketplaceSubscription } from '../models/AzureMarketplaceSubscription';
import { AzureMarketplaceSubscriptionStatus } from '../models/AzureMarketplaceSubscriptionStatus';
import { AzureMarketplaceTerm } from '../models/AzureMarketplaceTerm';
import { AzureMarketplaceVMPlanTechnicalConfiguration } from '../models/AzureMarketplaceVMPlanTechnicalConfiguration';
import { AzureMarketplaceValidation } from '../models/AzureMarketplaceValidation';
import { AzureMarketplaceVmPricePropertyItem } from '../models/AzureMarketplaceVmPricePropertyItem';
import { AzurePendingUpdateInfo } from '../models/AzurePendingUpdateInfo';
import { AzurePrice } from '../models/AzurePrice';
import { AzurePriceCadence } from '../models/AzurePriceCadence';
import { AzurePriceSchedule } from '../models/AzurePriceSchedule';
import { AzurePricingUnit } from '../models/AzurePricingUnit';
import { AzureProduct } from '../models/AzureProduct';
import { AzureProductAvailability } from '../models/AzureProductAvailability';
import { AzureProductBranch } from '../models/AzureProductBranch';
import { AzureProductFeatureAvailability } from '../models/AzureProductFeatureAvailability';
import { AzureProductListing } from '../models/AzureProductListing';
import { AzureProductListingAsset } from '../models/AzureProductListingAsset';
import { AzureProductPackageConfiguration } from '../models/AzureProductPackageConfiguration';
import { AzureProductProperty } from '../models/AzureProductProperty';
import { AzureProductSetup } from '../models/AzureProductSetup';
import { AzureProductSubmission } from '../models/AzureProductSubmission';
import { AzureProductVariant } from '../models/AzureProductVariant';
import { AzureProductVariantCustomMeter } from '../models/AzureProductVariantCustomMeter';
import { AzureProductVariantPriceSchedule } from '../models/AzureProductVariantPriceSchedule';
import { AzureProductVariantSubType } from '../models/AzureProductVariantSubType';
import { AzureProductVariantTrial } from '../models/AzureProductVariantTrial';
import { AzureTerm } from '../models/AzureTerm';
import { AzureTypeValue } from '../models/AzureTypeValue';
import { AzureVMPlanSku } from '../models/AzureVMPlanSku';
import { AzureValidationResult } from '../models/AzureValidationResult';
import { AzureVariantResource } from '../models/AzureVariantResource';
import { BillableDimension } from '../models/BillableDimension';
import { BillableDimensionFeeDetail } from '../models/BillableDimensionFeeDetail';
import { BillableDimensionPriceModelDetail } from '../models/BillableDimensionPriceModelDetail';
import { BillableDimensionUsageDailyRevenue } from '../models/BillableDimensionUsageDailyRevenue';
import { BillableMetric } from '../models/BillableMetric';
import { BillableMetricAggregationType } from '../models/BillableMetricAggregationType';
import { BillableMetricFilter } from '../models/BillableMetricFilter';
import { BillableMetricFilterGroup } from '../models/BillableMetricFilterGroup';
import { BillableMetricFilterOperation } from '../models/BillableMetricFilterOperation';
import { BillableMetricFilterValueType } from '../models/BillableMetricFilterValueType';
import { BillableMetricInfo } from '../models/BillableMetricInfo';
import { BillableMetricStatus } from '../models/BillableMetricStatus';
import { BillingAddonRecord } from '../models/BillingAddonRecord';
import { BillingCycle } from '../models/BillingCycle';
import { BillingDiscount } from '../models/BillingDiscount';
import { BillingDiscountType } from '../models/BillingDiscountType';
import { BillingInvoice } from '../models/BillingInvoice';
import { BillingInvoiceInfo } from '../models/BillingInvoiceInfo';
import { BillingInvoiceStatus } from '../models/BillingInvoiceStatus';
import { BillingInvoiceType } from '../models/BillingInvoiceType';
import { BillingMinimumCommitScope } from '../models/BillingMinimumCommitScope';
import { BillingPaymentInstallmentDetail } from '../models/BillingPaymentInstallmentDetail';
import { BillingPaymentStatus } from '../models/BillingPaymentStatus';
import { BillingPaymentTransaction } from '../models/BillingPaymentTransaction';
import { BillingPaymentTransactionInfo } from '../models/BillingPaymentTransactionInfo';
import { BillingPaymentTransactionType } from '../models/BillingPaymentTransactionType';
import { BillingRefundReasonCode } from '../models/BillingRefundReasonCode';
import { BillingRefundRequestInfo } from '../models/BillingRefundRequestInfo';
import { BillingWallet } from '../models/BillingWallet';
import { BillingWalletInfo } from '../models/BillingWalletInfo';
import { BillingWalletStatus } from '../models/BillingWalletStatus';
import { BillingWalletType } from '../models/BillingWalletType';
import { BuyerInfo } from '../models/BuyerInfo';
import { CancellationSchedule } from '../models/CancellationSchedule';
import { CancellationScheduleType } from '../models/CancellationScheduleType';
import { ChannelType } from '../models/ChannelType';
import { ClientDescribeInstanceResponseBody } from '../models/ClientDescribeInstanceResponseBody';
import { ClientDescribeInstanceResponseBodyModules } from '../models/ClientDescribeInstanceResponseBodyModules';
import { ClientDescribeInstanceResponseBodyModulesModule } from '../models/ClientDescribeInstanceResponseBodyModulesModule';
import { ClientDescribeInstanceResponseBodyModulesModuleProperties } from '../models/ClientDescribeInstanceResponseBodyModulesModuleProperties';
import { ClientDescribeInstanceResponseBodyModulesModulePropertiesProperty } from '../models/ClientDescribeInstanceResponseBodyModulesModulePropertiesProperty';
import { ClientDescribeInstanceResponseBodyModulesModulePropertiesPropertyPropertyValues } from '../models/ClientDescribeInstanceResponseBodyModulesModulePropertiesPropertyPropertyValues';
import { ClientDescribeInstanceResponseBodyModulesModulePropertiesPropertyPropertyValuesPropertyValue } from '../models/ClientDescribeInstanceResponseBodyModulesModulePropertiesPropertyPropertyValuesPropertyValue';
import { ClientDescribeInstanceResponseBodyRelationalData } from '../models/ClientDescribeInstanceResponseBodyRelationalData';
import { ClientDescribeOrderResponseBody } from '../models/ClientDescribeOrderResponseBody';
import { ClientDescribeOrderResponseBodyInstanceIds } from '../models/ClientDescribeOrderResponseBodyInstanceIds';
import { ClientDescribeOrderResponseBodySupplierTelephones } from '../models/ClientDescribeOrderResponseBodySupplierTelephones';
import { ClientPushMeteringDataRequestMeteringData } from '../models/ClientPushMeteringDataRequestMeteringData';
import { ClientSignupPageConfigInfo } from '../models/ClientSignupPageConfigInfo';
import { CommissionLifecycle } from '../models/CommissionLifecycle';
import { CommissionLifecycleEntry } from '../models/CommissionLifecycleEntry';
import { CommissionUpdateProposal } from '../models/CommissionUpdateProposal';
import { CommitDimension } from '../models/CommitDimension';
import { CommitDimensionType } from '../models/CommitDimensionType';
import { CommitRevenueDetail } from '../models/CommitRevenueDetail';
import { Company } from '../models/Company';
import { CompanyContact } from '../models/CompanyContact';
import { CompanyContactInfo } from '../models/CompanyContactInfo';
import { CompanyInfo } from '../models/CompanyInfo';
import { CompanyMetaInfo } from '../models/CompanyMetaInfo';
import { Contact } from '../models/Contact';
import { CosellAccountMappingConfig } from '../models/CosellAccountMappingConfig';
import { CosellActionReferral } from '../models/CosellActionReferral';
import { CosellActionsData } from '../models/CosellActionsData';
import { CosellAgentFundRequest } from '../models/CosellAgentFundRequest';
import { CosellAgentLifecycle } from '../models/CosellAgentLifecycle';
import { CosellAgentProposal } from '../models/CosellAgentProposal';
import { CosellAgentProposalKind } from '../models/CosellAgentProposalKind';
import { CosellAgentReferralState } from '../models/CosellAgentReferralState';
import { CosellAgentRejection } from '../models/CosellAgentRejection';
import { CosellAgentRun } from '../models/CosellAgentRun';
import { CosellAgentRunSnapshot } from '../models/CosellAgentRunSnapshot';
import { CosellAgentRunStatus } from '../models/CosellAgentRunStatus';
import { CosellAgentStatusCode } from '../models/CosellAgentStatusCode';
import { CosellClosedWonSummary } from '../models/CosellClosedWonSummary';
import { CosellConversationVisibility } from '../models/CosellConversationVisibility';
import { CosellDashboardData } from '../models/CosellDashboardData';
import { CosellDuplicateGroup } from '../models/CosellDuplicateGroup';
import { CosellDuplicateRef } from '../models/CosellDuplicateRef';
import { CosellDuplicateSummary } from '../models/CosellDuplicateSummary';
import { CosellFailureReason } from '../models/CosellFailureReason';
import { CosellFailureRef } from '../models/CosellFailureRef';
import { CosellIntelligenceConfigInfo } from '../models/CosellIntelligenceConfigInfo';
import { CosellLeadEnrichmentConfig } from '../models/CosellLeadEnrichmentConfig';
import { CosellMonthlyTCV } from '../models/CosellMonthlyTCV';
import { CosellMonthlyTrend } from '../models/CosellMonthlyTrend';
import { CosellOverview } from '../models/CosellOverview';
import { CosellPartnerContactMetrics } from '../models/CosellPartnerContactMetrics';
import { CosellProviderCount } from '../models/CosellProviderCount';
import { CosellProviderMetric } from '../models/CosellProviderMetric';
import { CosellRevenueMetric } from '../models/CosellRevenueMetric';
import { CosellTCVByCurrency } from '../models/CosellTCVByCurrency';
import { CosellTCVByMonth } from '../models/CosellTCVByMonth';
import { CosellTopContact } from '../models/CosellTopContact';
import { CosellTrendBucket } from '../models/CosellTrendBucket';
import { CosellleadDirection } from '../models/CosellleadDirection';
import { CosellleadInvitationStatus } from '../models/CosellleadInvitationStatus';
import { CosellleadPartner } from '../models/CosellleadPartner';
import { CosellreferralDirection } from '../models/CosellreferralDirection';
import { CosellreferralPartner } from '../models/CosellreferralPartner';
import { CreateBillingRefundRequestItem } from '../models/CreateBillingRefundRequestItem';
import { CreateBillingRefundRequestsRequest } from '../models/CreateBillingRefundRequestsRequest';
import { CreateBuyerParams } from '../models/CreateBuyerParams';
import { CreateCreditWalletParam } from '../models/CreateCreditWalletParam';
import { CreateEntitlementParams } from '../models/CreateEntitlementParams';
import { CreateOfferSetParams } from '../models/CreateOfferSetParams';
import { CreateReferralRequest } from '../models/CreateReferralRequest';
import { CreateUsageRecordGroupParams } from '../models/CreateUsageRecordGroupParams';
import { CreatedBySource } from '../models/CreatedBySource';
import { CrmContactSyncFailure } from '../models/CrmContactSyncFailure';
import { CrmContactSyncFailureReason } from '../models/CrmContactSyncFailureReason';
import { CrmFieldOption } from '../models/CrmFieldOption';
import { CrmFieldRecipient } from '../models/CrmFieldRecipient';
import { CrmSource } from '../models/CrmSource';
import { CrudListBaseResponseAuditingEvent } from '../models/CrudListBaseResponseAuditingEvent';
import { CrudListBaseResponseOrmBillingRefundRequest } from '../models/CrudListBaseResponseOrmBillingRefundRequest';
import { CrudListBaseResponseOrmEntitlementCancellationRequest } from '../models/CrudListBaseResponseOrmEntitlementCancellationRequest';
import { CrudListBaseResponseOrmFundingApplication } from '../models/CrudListBaseResponseOrmFundingApplication';
import { CrudListBaseResponseOrmIdentityBuyer } from '../models/CrudListBaseResponseOrmIdentityBuyer';
import { CrudListBaseResponseOrmIdentityContact } from '../models/CrudListBaseResponseOrmIdentityContact';
import { CrudListBaseResponseOrmProduct } from '../models/CrudListBaseResponseOrmProduct';
import { CrudListBaseResponseOrmWorkloadEntitlement } from '../models/CrudListBaseResponseOrmWorkloadEntitlement';
import { CrudListBaseResponseOrmWorkloadOffer } from '../models/CrudListBaseResponseOrmWorkloadOffer';
import { CrudListBaseResponseOrmWorkloadOfferSet } from '../models/CrudListBaseResponseOrmWorkloadOfferSet';
import { DatabaseSqlNullTime } from '../models/DatabaseSqlNullTime';
import { DealType } from '../models/DealType';
import { DimensionTagConfig } from '../models/DimensionTagConfig';
import { DiscountGroupOperator } from '../models/DiscountGroupOperator';
import { DivideEntitlementCommitParams } from '../models/DivideEntitlementCommitParams';
import { DuplicateOpenReferral } from '../models/DuplicateOpenReferral';
import { EmailNotificationScopeEventConfig } from '../models/EmailNotificationScopeEventConfig';
import { EnrichmentDataStatus } from '../models/EnrichmentDataStatus';
import { EnrichmentInputSource } from '../models/EnrichmentInputSource';
import { EntitlementCancellationRequestInfo } from '../models/EntitlementCancellationRequestInfo';
import { EntitlementCancellationRequestInput } from '../models/EntitlementCancellationRequestInput';
import { EntitlementCancellationRequestWithdraw } from '../models/EntitlementCancellationRequestWithdraw';
import { EntitlementInfo } from '../models/EntitlementInfo';
import { EntitlementStatus } from '../models/EntitlementStatus';
import { EntitlementTermInfo } from '../models/EntitlementTermInfo';
import { EntitlementTermType } from '../models/EntitlementTermType';
import { EntityField } from '../models/EntityField';
import { EntityFieldOption } from '../models/EntityFieldOption';
import { EntityFieldRecipient } from '../models/EntityFieldRecipient';
import { EntityType } from '../models/EntityType';
import { ErrorCode } from '../models/ErrorCode';
import { ErrorResponse } from '../models/ErrorResponse';
import { EulaType } from '../models/EulaType';
import { FundingApplicationCosellAgentInfo } from '../models/FundingApplicationCosellAgentInfo';
import { FundingApplicationDraftResponse } from '../models/FundingApplicationDraftResponse';
import { FundingBenefit } from '../models/FundingBenefit';
import { FundingCardOption } from '../models/FundingCardOption';
import { FundingapplicationPartner } from '../models/FundingapplicationPartner';
import { GCPOpportunity } from '../models/GCPOpportunity';
import { GcpAgreementDocument } from '../models/GcpAgreementDocument';
import { GcpAmountConstraint } from '../models/GcpAmountConstraint';
import { GcpAmountUnit } from '../models/GcpAmountUnit';
import { GcpCommitmentAmountPerPeriodTemplate } from '../models/GcpCommitmentAmountPerPeriodTemplate';
import { GcpMarketplacceEventType } from '../models/GcpMarketplacceEventType';
import { GcpMarketplaceAgreementDocument } from '../models/GcpMarketplaceAgreementDocument';
import { GcpMarketplaceConsumer } from '../models/GcpMarketplaceConsumer';
import { GcpMarketplaceDocument } from '../models/GcpMarketplaceDocument';
import { GcpMarketplaceEntitlement } from '../models/GcpMarketplaceEntitlement';
import { GcpMarketplaceEntitlementState } from '../models/GcpMarketplaceEntitlementState';
import { GcpMarketplaceEvent } from '../models/GcpMarketplaceEvent';
import { GcpMarketplaceExistingOfferData } from '../models/GcpMarketplaceExistingOfferData';
import { GcpMarketplaceExistingPrivateOffer } from '../models/GcpMarketplaceExistingPrivateOffer';
import { GcpMarketplaceExternalGoogleLink } from '../models/GcpMarketplaceExternalGoogleLink';
import { GcpMarketplaceIsvInfo } from '../models/GcpMarketplaceIsvInfo';
import { GcpMarketplaceMeteringMetricValue } from '../models/GcpMarketplaceMeteringMetricValue';
import { GcpMarketplaceMeteringMetricValueSet } from '../models/GcpMarketplaceMeteringMetricValueSet';
import { GcpMarketplaceMeteringMoney } from '../models/GcpMarketplaceMeteringMoney';
import { GcpMarketplaceMeteringOperation } from '../models/GcpMarketplaceMeteringOperation';
import { GcpMarketplaceOfferDealType } from '../models/GcpMarketplaceOfferDealType';
import { GcpMarketplaceOfferProration } from '../models/GcpMarketplaceOfferProration';
import { GcpMarketplaceOfferStartPolicy } from '../models/GcpMarketplaceOfferStartPolicy';
import { GcpMarketplaceOfferTemplatePolicies } from '../models/GcpMarketplaceOfferTemplatePolicies';
import { GcpMarketplacePriceModel } from '../models/GcpMarketplacePriceModel';
import { GcpMarketplacePrivateOffer } from '../models/GcpMarketplacePrivateOffer';
import { GcpMarketplacePrivateOfferCustomerInfo } from '../models/GcpMarketplacePrivateOfferCustomerInfo';
import { GcpMarketplacePrivateOfferInstallment } from '../models/GcpMarketplacePrivateOfferInstallment';
import { GcpMarketplacePrivateOfferInstallmentTimeline } from '../models/GcpMarketplacePrivateOfferInstallmentTimeline';
import { GcpMarketplacePrivateOfferMetricDetail } from '../models/GcpMarketplacePrivateOfferMetricDetail';
import { GcpMarketplacePrivateOfferMetricInformation } from '../models/GcpMarketplacePrivateOfferMetricInformation';
import { GcpMarketplacePrivateOfferMigrationMetadata } from '../models/GcpMarketplacePrivateOfferMigrationMetadata';
import { GcpMarketplacePrivateOfferPolicies } from '../models/GcpMarketplacePrivateOfferPolicies';
import { GcpMarketplacePrivateOfferPriceModel } from '../models/GcpMarketplacePrivateOfferPriceModel';
import { GcpMarketplacePrivateOfferPriceModelCommitment } from '../models/GcpMarketplacePrivateOfferPriceModelCommitment';
import { GcpMarketplacePrivateOfferPriceModelDiscount } from '../models/GcpMarketplacePrivateOfferPriceModelDiscount';
import { GcpMarketplacePrivateOfferPriceModelFixed } from '../models/GcpMarketplacePrivateOfferPriceModelFixed';
import { GcpMarketplacePrivateOfferPriceModelOverage } from '../models/GcpMarketplacePrivateOfferPriceModelOverage';
import { GcpMarketplacePrivateOfferPriceModelPayg } from '../models/GcpMarketplacePrivateOfferPriceModelPayg';
import { GcpMarketplacePrivateOfferPriceModelType } from '../models/GcpMarketplacePrivateOfferPriceModelType';
import { GcpMarketplacePrivateOfferProviderInfo } from '../models/GcpMarketplacePrivateOfferProviderInfo';
import { GcpMarketplacePrivateOfferReplacementMetadata } from '../models/GcpMarketplacePrivateOfferReplacementMetadata';
import { GcpMarketplacePrivateOfferRevenueShare } from '../models/GcpMarketplacePrivateOfferRevenueShare';
import { GcpMarketplacePrivateOfferState } from '../models/GcpMarketplacePrivateOfferState';
import { GcpMarketplacePrivateOfferTerm } from '../models/GcpMarketplacePrivateOfferTerm';
import { GcpMarketplacePrivateOfferTermDurationConstraint } from '../models/GcpMarketplacePrivateOfferTermDurationConstraint';
import { GcpMarketplacePrivateOfferTermTemplate } from '../models/GcpMarketplacePrivateOfferTermTemplate';
import { GcpMarketplaceProduct } from '../models/GcpMarketplaceProduct';
import { GcpMarketplaceProductAccessState } from '../models/GcpMarketplaceProductAccessState';
import { GcpMarketplaceProductDerivedDiscoveryState } from '../models/GcpMarketplaceProductDerivedDiscoveryState';
import { GcpMarketplaceProductDocumentationSpec } from '../models/GcpMarketplaceProductDocumentationSpec';
import { GcpMarketplaceProductExternalAccountSpec } from '../models/GcpMarketplaceProductExternalAccountSpec';
import { GcpMarketplaceProductFeature } from '../models/GcpMarketplaceProductFeature';
import { GcpMarketplaceProductFeatureValue } from '../models/GcpMarketplaceProductFeatureValue';
import { GcpMarketplaceProductInfo } from '../models/GcpMarketplaceProductInfo';
import { GcpMarketplaceProductLicenseSpec } from '../models/GcpMarketplaceProductLicenseSpec';
import { GcpMarketplaceProductListingSpec } from '../models/GcpMarketplaceProductListingSpec';
import { GcpMarketplaceProductMarketingSpec } from '../models/GcpMarketplaceProductMarketingSpec';
import { GcpMarketplaceProductMeteringMetric } from '../models/GcpMarketplaceProductMeteringMetric';
import { GcpMarketplaceProductPriceInfo } from '../models/GcpMarketplaceProductPriceInfo';
import { GcpMarketplaceProductPurchaseOptionSpec } from '../models/GcpMarketplaceProductPurchaseOptionSpec';
import { GcpMarketplaceProductPurchaseSpec } from '../models/GcpMarketplaceProductPurchaseSpec';
import { GcpMarketplaceProductServiceConfig } from '../models/GcpMarketplaceProductServiceConfig';
import { GcpMarketplaceProductServiceConfigBilling } from '../models/GcpMarketplaceProductServiceConfigBilling';
import { GcpMarketplaceProductSubscriptionPlan } from '../models/GcpMarketplaceProductSubscriptionPlan';
import { GcpMarketplaceProductSupportSpec } from '../models/GcpMarketplaceProductSupportSpec';
import { GcpMarketplaceProductTermsSpec } from '../models/GcpMarketplaceProductTermsSpec';
import { GcpMarketplaceProductUsageFee } from '../models/GcpMarketplaceProductUsageFee';
import { GcpMarketplaceProductValidationSummary } from '../models/GcpMarketplaceProductValidationSummary';
import { GcpMarketplacePurchaseChannel } from '../models/GcpMarketplacePurchaseChannel';
import { GcpMarketplaceResellerInfo } from '../models/GcpMarketplaceResellerInfo';
import { GcpMarketplaceResellerPrivateOfferPlan } from '../models/GcpMarketplaceResellerPrivateOfferPlan';
import { GcpMarketplaceResellerPrivateOfferPlanAgreementDocuments } from '../models/GcpMarketplaceResellerPrivateOfferPlanAgreementDocuments';
import { GcpMarketplaceResellerPrivateOfferPlanDurationConfig } from '../models/GcpMarketplaceResellerPrivateOfferPlanDurationConfig';
import { GcpMarketplaceResellerPrivateOfferPlanInstallmentTemplate } from '../models/GcpMarketplaceResellerPrivateOfferPlanInstallmentTemplate';
import { GcpMarketplaceResellerPrivateOfferPlanInstallmentTimelineTemplate } from '../models/GcpMarketplaceResellerPrivateOfferPlanInstallmentTimelineTemplate';
import { GcpMarketplaceResellerPrivateOfferPlanMargin } from '../models/GcpMarketplaceResellerPrivateOfferPlanMargin';
import { GcpMarketplaceResellerPrivateOfferPlanMarginPercentage } from '../models/GcpMarketplaceResellerPrivateOfferPlanMarginPercentage';
import { GcpMarketplaceResellerPrivateOfferPlanMetainfo } from '../models/GcpMarketplaceResellerPrivateOfferPlanMetainfo';
import { GcpMarketplaceResellerPrivateOfferPlanNewState } from '../models/GcpMarketplaceResellerPrivateOfferPlanNewState';
import { GcpMarketplaceResellerPrivateOfferPlanPriceModelSkuList } from '../models/GcpMarketplaceResellerPrivateOfferPlanPriceModelSkuList';
import { GcpMarketplaceResellerPrivateOfferPlanPriceModelSkuRepresentation } from '../models/GcpMarketplaceResellerPrivateOfferPlanPriceModelSkuRepresentation';
import { GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplate } from '../models/GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplate';
import { GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplateCommitment } from '../models/GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplateCommitment';
import { GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplateFixedPrice } from '../models/GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplateFixedPrice';
import { GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplateOverage } from '../models/GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplateOverage';
import { GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplatePayg } from '../models/GcpMarketplaceResellerPrivateOfferPlanPriceModelTemplatePayg';
import { GcpMarketplaceResellerPrivateOfferPlanReplacementMetadata } from '../models/GcpMarketplaceResellerPrivateOfferPlanReplacementMetadata';
import { GcpMarketplaceResellerPrivateOfferPlanReusePolicy } from '../models/GcpMarketplaceResellerPrivateOfferPlanReusePolicy';
import { GcpMarketplaceResellerPrivateOfferPlanState } from '../models/GcpMarketplaceResellerPrivateOfferPlanState';
import { GcpMarketplaceResellerPrivateOfferPlanStateTransition } from '../models/GcpMarketplaceResellerPrivateOfferPlanStateTransition';
import { GcpMarketplaceResellerPrivateOfferPlanStateType } from '../models/GcpMarketplaceResellerPrivateOfferPlanStateType';
import { GcpMarketplaceRevenueShareChange } from '../models/GcpMarketplaceRevenueShareChange';
import { GcpMarketplaceRevenueShareType } from '../models/GcpMarketplaceRevenueShareType';
import { GcpMarketplaceRevenueShareValue } from '../models/GcpMarketplaceRevenueShareValue';
import { GcpMarketplaceStandardOffer } from '../models/GcpMarketplaceStandardOffer';
import { GcpMarketplaceStartPolicy } from '../models/GcpMarketplaceStartPolicy';
import { GcpMarketplaceUnstructuredDocument } from '../models/GcpMarketplaceUnstructuredDocument';
import { GcpMarketplaceUsagePlanPriceModel } from '../models/GcpMarketplaceUsagePlanPriceModel';
import { GcpMarketplaceUserAccount } from '../models/GcpMarketplaceUserAccount';
import { GcpMarketplaceUserAccountApproval } from '../models/GcpMarketplaceUserAccountApproval';
import { GcpMarketplaceUserAccountApprovalState } from '../models/GcpMarketplaceUserAccountApprovalState';
import { GcpMarketplaceUserAccountState } from '../models/GcpMarketplaceUserAccountState';
import { GcpMarketplaceUserLabel } from '../models/GcpMarketplaceUserLabel';
import { GcpOfferSkuDiscount } from '../models/GcpOfferSkuDiscount';
import { GcpPeriodDuration } from '../models/GcpPeriodDuration';
import { GcpPeriodDurationUnit } from '../models/GcpPeriodDurationUnit';
import { GcpPreviousCreditBalancePolicy } from '../models/GcpPreviousCreditBalancePolicy';
import { GcpPriceModelDiscountTemplate } from '../models/GcpPriceModelDiscountTemplate';
import { GcpPriceTier } from '../models/GcpPriceTier';
import { GcpPriceValue } from '../models/GcpPriceValue';
import { GcpPrivateOfferSkuDiscount } from '../models/GcpPrivateOfferSkuDiscount';
import { GcpUserInfo } from '../models/GcpUserInfo';
import { GetAIUsageResponse } from '../models/GetAIUsageResponse';
import { GetOrganizationLicensesAndServicesResponse } from '../models/GetOrganizationLicensesAndServicesResponse';
import { GetRevenueReportParams } from '../models/GetRevenueReportParams';
import { GithubComAlibabacloudGoMarket20151101V3ClientPushMeteringDataRequest } from '../models/GithubComAlibabacloudGoMarket20151101V3ClientPushMeteringDataRequest';
import { GithubComAlibabacloudGoMarket20151101V3ClientPushMeteringDataResponseBody } from '../models/GithubComAlibabacloudGoMarket20151101V3ClientPushMeteringDataResponseBody';
import { GithubComAlibabacloudGoMarketplaceintl20221230ClientPushMeteringDataRequest } from '../models/GithubComAlibabacloudGoMarketplaceintl20221230ClientPushMeteringDataRequest';
import { GithubComAlibabacloudGoMarketplaceintl20221230ClientPushMeteringDataResponseBody } from '../models/GithubComAlibabacloudGoMarketplaceintl20221230ClientPushMeteringDataResponseBody';
import { GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesTag } from '../models/GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesTag';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesAccount } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesAccount';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesAddress } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesAddress';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesBenefitAllocationStatus } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesBenefitAllocationStatus';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesBenefitApplicationStatus } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesBenefitApplicationStatus';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesContact } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesContact';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesCustomer } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesCustomer';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesCustomerProjectsContext } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesCustomerProjectsContext';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesEngagementCustomer } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesEngagementCustomer';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesEngagementCustomerProjectDetails } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesEngagementCustomerProjectDetails';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesEngagementMember } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesEngagementMember';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesExpectedCustomerSpend } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesExpectedCustomerSpend';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesFileDetail } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesFileDetail';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesFulfillmentType } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesFulfillmentType';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadContact } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadContact';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadContext } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadContext';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadCustomer } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadCustomer';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInsights } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInsights';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInteraction } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInteraction';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInvitationCustomer } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInvitationCustomer';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInvitationInteraction } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInvitationInteraction';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInvitationPayload } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLeadInvitationPayload';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLifeCycle } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesLifeCycle';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesMarketing } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesMarketing';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesMonetaryValue } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesMonetaryValue';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesNextStepsHistory } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesNextStepsHistory';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesOpportunityQuality } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesOpportunityQuality';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProject } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProject';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProjectDetails } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProjectDetails';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProspectingInsights } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProspectingInsights';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProspectingResult } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProspectingResult';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProspectingResultAws } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProspectingResultAws';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProspectingResultCustomer } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesProspectingResultCustomer';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesReceiver } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesReceiver';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesRecommendation } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesRecommendation';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesRelatedEntityIdentifiers } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesRelatedEntityIdentifiers';
import { GithubComSugerioMarketplaceServicePkgIntegrationAceTypesSoftwareRevenue } from '../models/GithubComSugerioMarketplaceServicePkgIntegrationAceTypesSoftwareRevenue';
import { GroupByInterval } from '../models/GroupByInterval';
import { HandlerGetEnrichmentProgressResponse } from '../models/HandlerGetEnrichmentProgressResponse';
import { HandlerValidateQueryRequest } from '../models/HandlerValidateQueryRequest';
import { HandlerValidateQueryResponse } from '../models/HandlerValidateQueryResponse';
import { HubspotList } from '../models/HubspotList';
import { IdentityBuyer } from '../models/IdentityBuyer';
import { IdentityConctactInfo } from '../models/IdentityConctactInfo';
import { IdentityContact } from '../models/IdentityContact';
import { InvitationToPartner } from '../models/InvitationToPartner';
import { InvitePartnerCollaborationRequest } from '../models/InvitePartnerCollaborationRequest';
import { InvoiceAddFixedFee } from '../models/InvoiceAddFixedFee';
import { InvoiceAdjustDiscountByDimension } from '../models/InvoiceAdjustDiscountByDimension';
import { InvoiceAdjustMinimumSpendByDimension } from '../models/InvoiceAdjustMinimumSpendByDimension';
import { InvoiceAdjustOverallDiscount } from '../models/InvoiceAdjustOverallDiscount';
import { InvoiceAdjustOverallMinimumSpend } from '../models/InvoiceAdjustOverallMinimumSpend';
import { LastModifiedBy } from '../models/LastModifiedBy';
import { LeadEnrichmentAutoShare } from '../models/LeadEnrichmentAutoShare';
import { LeadEnrichmentContactSelection } from '../models/LeadEnrichmentContactSelection';
import { LeadEnrichmentFieldMapping } from '../models/LeadEnrichmentFieldMapping';
import { LibBillingAwsBillingEvent } from '../models/LibBillingAwsBillingEvent';
import { LibBillingAzureCmaRevenue } from '../models/LibBillingAzureCmaRevenue';
import { LibBillingGcpChargeUsage } from '../models/LibBillingGcpChargeUsage';
import { LibIdentityApiClient } from '../models/LibIdentityApiClient';
import { LibIdentityUser } from '../models/LibIdentityUser';
import { LibUpdateEntitlementNameParams } from '../models/LibUpdateEntitlementNameParams';
import { LicenseView } from '../models/LicenseView';
import { ListCosellReferralsResponse } from '../models/ListCosellReferralsResponse';
import { ListNotificationEventsResponse } from '../models/ListNotificationEventsResponse';
import { ListNotificationMessagesResponse } from '../models/ListNotificationMessagesResponse';
import { ListOperationsResponse } from '../models/ListOperationsResponse';
import { ListOperationsV2Request } from '../models/ListOperationsV2Request';
import { ListOrganizationsByUserRow } from '../models/ListOrganizationsByUserRow';
import { ListRevenueRecordDetailsResponse } from '../models/ListRevenueRecordDetailsResponse';
import { ListRevenueRecordsResponse } from '../models/ListRevenueRecordsResponse';
import { ListSupportTicketsResponse } from '../models/ListSupportTicketsResponse';
import { ListUsageMeteringDailyRecordsResponse } from '../models/ListUsageMeteringDailyRecordsResponse';
import { ListUsageRecordGroupsResponse } from '../models/ListUsageRecordGroupsResponse';
import { ListUsageRecordReportsResponse } from '../models/ListUsageRecordReportsResponse';
import { LocationWithRegion } from '../models/LocationWithRegion';
import { MarketplacemeteringBatchMeterUsageOutput } from '../models/MarketplacemeteringBatchMeterUsageOutput';
import { Marketplacemeteringv1BatchUsageEventOkResponse } from '../models/Marketplacemeteringv1BatchUsageEventOkResponse';
import { Marketplacemeteringv1UsageBatchEventOkMessage } from '../models/Marketplacemeteringv1UsageBatchEventOkMessage';
import { Marketplacemeteringv1UsageEventConflictResponse } from '../models/Marketplacemeteringv1UsageEventConflictResponse';
import { Marketplacemeteringv1UsageEventConflictResponseAdditionalInfo } from '../models/Marketplacemeteringv1UsageEventConflictResponseAdditionalInfo';
import { Marketplacemeteringv1UsageEventOkResponse } from '../models/Marketplacemeteringv1UsageEventOkResponse';
import { Marketplacemeteringv1UsageEventStatusEnum } from '../models/Marketplacemeteringv1UsageEventStatusEnum';
import { MeteringDimension } from '../models/MeteringDimension';
import { MeteringUsageRecord } from '../models/MeteringUsageRecord';
import { MeteringUsageRecordGroup } from '../models/MeteringUsageRecordGroup';
import { MeteringUsageRecordGroupByKey } from '../models/MeteringUsageRecordGroupByKey';
import { MeteringUsageRecordGroupMetaInfo } from '../models/MeteringUsageRecordGroupMetaInfo';
import { MeteringUsageRecordReport } from '../models/MeteringUsageRecordReport';
import { MeteringUsageRecordReportInfo } from '../models/MeteringUsageRecordReportInfo';
import { MicrosoftPartnerReferral } from '../models/MicrosoftPartnerReferral';
import { MicrosoftPartnerReferralAdditionalRequirements } from '../models/MicrosoftPartnerReferralAdditionalRequirements';
import { MicrosoftPartnerReferralAddress } from '../models/MicrosoftPartnerReferralAddress';
import { MicrosoftPartnerReferralConsent } from '../models/MicrosoftPartnerReferralConsent';
import { MicrosoftPartnerReferralContactPreference } from '../models/MicrosoftPartnerReferralContactPreference';
import { MicrosoftPartnerReferralContract } from '../models/MicrosoftPartnerReferralContract';
import { MicrosoftPartnerReferralDetail } from '../models/MicrosoftPartnerReferralDetail';
import { MicrosoftPartnerReferralInviteContext } from '../models/MicrosoftPartnerReferralInviteContext';
import { MicrosoftPartnerReferralInvitedByInfo } from '../models/MicrosoftPartnerReferralInvitedByInfo';
import { MicrosoftPartnerReferralIot } from '../models/MicrosoftPartnerReferralIot';
import { MicrosoftPartnerReferralLink } from '../models/MicrosoftPartnerReferralLink';
import { MicrosoftPartnerReferralLinkInfo } from '../models/MicrosoftPartnerReferralLinkInfo';
import { MicrosoftPartnerReferralPerson } from '../models/MicrosoftPartnerReferralPerson';
import { MicrosoftPartnerReferralProfile } from '../models/MicrosoftPartnerReferralProfile';
import { MicrosoftPartnerReferralProfileId } from '../models/MicrosoftPartnerReferralProfileId';
import { MicrosoftPartnerReferralQualification } from '../models/MicrosoftPartnerReferralQualification';
import { MicrosoftPartnerReferralRequirementAttribute } from '../models/MicrosoftPartnerReferralRequirementAttribute';
import { MicrosoftPartnerReferralRequirements } from '../models/MicrosoftPartnerReferralRequirements';
import { MicrosoftPartnerReferralSolution } from '../models/MicrosoftPartnerReferralSolution';
import { MicrosoftPartnerReferralStatus } from '../models/MicrosoftPartnerReferralStatus';
import { MicrosoftPartnerReferralSubStatus } from '../models/MicrosoftPartnerReferralSubStatus';
import { MicrosoftPartnerReferralTag } from '../models/MicrosoftPartnerReferralTag';
import { MicrosoftPartnerReferralTarget } from '../models/MicrosoftPartnerReferralTarget';
import { MicrosoftPartnerReferralTargetType } from '../models/MicrosoftPartnerReferralTargetType';
import { MicrosoftPartnerReferralTrackingInfo } from '../models/MicrosoftPartnerReferralTrackingInfo';
import { MicrosoftPartnerReferralType } from '../models/MicrosoftPartnerReferralType';
import { MicrosoftReferralSet } from '../models/MicrosoftReferralSet';
import { MicrosoftSolution } from '../models/MicrosoftSolution';
import { MicrosoftSolutionIdentifier } from '../models/MicrosoftSolutionIdentifier';
import { MicrosoftSolutionLookupResponse } from '../models/MicrosoftSolutionLookupResponse';
import { MonthlyEngagement } from '../models/MonthlyEngagement';
import { NewUsageRecordGroup } from '../models/NewUsageRecordGroup';
import { NotificationChannel } from '../models/NotificationChannel';
import { NotificationConfigInfo } from '../models/NotificationConfigInfo';
import { NotificationEvent } from '../models/NotificationEvent';
import { NotificationEventAction } from '../models/NotificationEventAction';
import { NotificationEventStatus } from '../models/NotificationEventStatus';
import { NotificationLease } from '../models/NotificationLease';
import { NotificationMessageInfo } from '../models/NotificationMessageInfo';
import { NotificationScope } from '../models/NotificationScope';
import { NotificationSenderProvider } from '../models/NotificationSenderProvider';
import { NotificationmessageType } from '../models/NotificationmessageType';
import { OfferDeliveryMethod } from '../models/OfferDeliveryMethod';
import { OfferDiscountGroupApplication } from '../models/OfferDiscountGroupApplication';
import { OfferDiscountGroupCondition } from '../models/OfferDiscountGroupCondition';
import { OfferDiscountGroupFilter } from '../models/OfferDiscountGroupFilter';
import { OfferFieldMappingConfigInfo } from '../models/OfferFieldMappingConfigInfo';
import { OfferFillerConfigInfo } from '../models/OfferFillerConfigInfo';
import { OfferFillerCrmPartnerConfigInfo } from '../models/OfferFillerCrmPartnerConfigInfo';
import { OfferFillerFieldMappingInfo } from '../models/OfferFillerFieldMappingInfo';
import { OfferInfo } from '../models/OfferInfo';
import { OfferReference } from '../models/OfferReference';
import { OfferSetInfo } from '../models/OfferSetInfo';
import { OfferSetStatus } from '../models/OfferSetStatus';
import { OfferStatus } from '../models/OfferStatus';
import { OfferSubStatus } from '../models/OfferSubStatus';
import { OfferTargetObject } from '../models/OfferTargetObject';
import { OfferType } from '../models/OfferType';
import { OfferVisibility } from '../models/OfferVisibility';
import { OnboardingCheck } from '../models/OnboardingCheck';
import { OnboardingCheckKey } from '../models/OnboardingCheckKey';
import { OnboardingCheckState } from '../models/OnboardingCheckState';
import { OnboardingInfo } from '../models/OnboardingInfo';
import { OnboardingStatus } from '../models/OnboardingStatus';
import { OnboardingStep } from '../models/OnboardingStep';
import { OnboardingStepKey } from '../models/OnboardingStepKey';
import { OnboardingStepState } from '../models/OnboardingStepState';
import { Operation } from '../models/Operation';
import { OperationEventsResponse } from '../models/OperationEventsResponse';
import { OperationExecutionDetails } from '../models/OperationExecutionDetails';
import { OperationFilter } from '../models/OperationFilter';
import { OperationHistoryEvent } from '../models/OperationHistoryEvent';
import { OperationType } from '../models/OperationType';
import { OppOwner } from '../models/OppOwner';
import { OpportunityFieldMapping } from '../models/OpportunityFieldMapping';
import { OpportunityInfo } from '../models/OpportunityInfo';
import { OracleCceAddress } from '../models/OracleCceAddress';
import { OracleCceAmount } from '../models/OracleCceAmount';
import { OracleCceAudit } from '../models/OracleCceAudit';
import { OracleCceCommercialLine } from '../models/OracleCceCommercialLine';
import { OracleCceCommercialLineInput } from '../models/OracleCceCommercialLineInput';
import { OracleCceCommercialLinesWrite } from '../models/OracleCceCommercialLinesWrite';
import { OracleCceContact } from '../models/OracleCceContact';
import { OracleCceContactInput } from '../models/OracleCceContactInput';
import { OracleCceCreate } from '../models/OracleCceCreate';
import { OracleCceCreateEngagementRequest } from '../models/OracleCceCreateEngagementRequest';
import { OracleCceCustomer } from '../models/OracleCceCustomer';
import { OracleCceDecision } from '../models/OracleCceDecision';
import { OracleCceEngagement } from '../models/OracleCceEngagement';
import { OracleCceOutcome } from '../models/OracleCceOutcome';
import { OracleCcePartnerContactsWrite } from '../models/OracleCcePartnerContactsWrite';
import { OracleCceProductAttribute } from '../models/OracleCceProductAttribute';
import { OracleCceProductAttributeSelection } from '../models/OracleCceProductAttributeSelection';
import { OracleCceProductAttributeValue } from '../models/OracleCceProductAttributeValue';
import { OracleCceReference } from '../models/OracleCceReference';
import { OracleCceSalesRep } from '../models/OracleCceSalesRep';
import { OracleCceSelectedValue } from '../models/OracleCceSelectedValue';
import { OracleCceSharing } from '../models/OracleCceSharing';
import { OracleCceStatus } from '../models/OracleCceStatus';
import { OracleContact } from '../models/OracleContact';
import { OracleListingPricingPlan } from '../models/OracleListingPricingPlan';
import { OracleListingPricingRate } from '../models/OracleListingPricingRate';
import { OracleListingUsageDimension } from '../models/OracleListingUsageDimension';
import { OracleListingVersion } from '../models/OracleListingVersion';
import { OracleMarketplaceBuyer } from '../models/OracleMarketplaceBuyer';
import { OracleMarketplaceOffer } from '../models/OracleMarketplaceOffer';
import { OracleMarketplaceProduct } from '../models/OracleMarketplaceProduct';
import { OracleMeteringRequest } from '../models/OracleMeteringRequest';
import { OracleMeteringResponse } from '../models/OracleMeteringResponse';
import { OracleNamedLink } from '../models/OracleNamedLink';
import { OracleOfferPricing } from '../models/OracleOfferPricing';
import { OracleOfferResourceBundle } from '../models/OracleOfferResourceBundle';
import { OracleRevenueRecordDetail } from '../models/OracleRevenueRecordDetail';
import { OracleSupportContact } from '../models/OracleSupportContact';
import { OracleUsageRecordSubmission } from '../models/OracleUsageRecordSubmission';
import { OrganizationConfigInfo } from '../models/OrganizationConfigInfo';
import { OrganizationEnvironment } from '../models/OrganizationEnvironment';
import { OrganizationInfo } from '../models/OrganizationInfo';
import { OrganizationServiceView } from '../models/OrganizationServiceView';
import { OrganizationType } from '../models/OrganizationType';
import { OriginalEulaInfo } from '../models/OriginalEulaInfo';
import { OrmBillingRefundRequest } from '../models/OrmBillingRefundRequest';
import { OrmCosellLead } from '../models/OrmCosellLead';
import { OrmCosellReferral } from '../models/OrmCosellReferral';
import { OrmEntitlementCancellationRequest } from '../models/OrmEntitlementCancellationRequest';
import { OrmFundingApplication } from '../models/OrmFundingApplication';
import { OrmIdentityBuyer } from '../models/OrmIdentityBuyer';
import { OrmIdentityContact } from '../models/OrmIdentityContact';
import { OrmNotificationMessage } from '../models/OrmNotificationMessage';
import { OrmProduct } from '../models/OrmProduct';
import { OrmWorkloadEntitlement } from '../models/OrmWorkloadEntitlement';
import { OrmWorkloadOffer } from '../models/OrmWorkloadOffer';
import { OrmWorkloadOfferSet } from '../models/OrmWorkloadOfferSet';
import { Partner } from '../models/Partner';
import { PartnerChampionContact } from '../models/PartnerChampionContact';
import { PartnerContactCollaborationScore } from '../models/PartnerContactCollaborationScore';
import { PartnerContactInfo } from '../models/PartnerContactInfo';
import { PartnerContactsResponse } from '../models/PartnerContactsResponse';
import { PartnerService } from '../models/PartnerService';
import { PartnerUsageMeteringConfig } from '../models/PartnerUsageMeteringConfig';
import { Partnerapiv1ContractTerm } from '../models/Partnerapiv1ContractTerm';
import { PaymentConfig } from '../models/PaymentConfig';
import { PaymentInstallment } from '../models/PaymentInstallment';
import { PaymentScheduleType } from '../models/PaymentScheduleType';
import { PaymentTransactionListPaymentTransactionsResponse } from '../models/PaymentTransactionListPaymentTransactionsResponse';
import { PendingSubmission } from '../models/PendingSubmission';
import { PreCheckCrossCloudConflictAction } from '../models/PreCheckCrossCloudConflictAction';
import { PreCheckCrossCloudConflictInfo } from '../models/PreCheckCrossCloudConflictInfo';
import { PreCheckCrossCloudConflictMatchType } from '../models/PreCheckCrossCloudConflictMatchType';
import { PriceModelBasic } from '../models/PriceModelBasic';
import { PriceModelBulk } from '../models/PriceModelBulk';
import { PriceModelCategory } from '../models/PriceModelCategory';
import { PriceModelMatrix } from '../models/PriceModelMatrix';
import { PriceModelMatrixConfigGroup } from '../models/PriceModelMatrixConfigGroup';
import { PriceModelMatrixProperty } from '../models/PriceModelMatrixProperty';
import { PriceModelPercentage } from '../models/PriceModelPercentage';
import { PriceModelTiered } from '../models/PriceModelTiered';
import { PriceModelTieredConfig } from '../models/PriceModelTieredConfig';
import { PriceModelTieredPercentage } from '../models/PriceModelTieredPercentage';
import { PriceModelTieredPercentageConfig } from '../models/PriceModelTieredPercentageConfig';
import { PriceModelVolume } from '../models/PriceModelVolume';
import { PriceModelVolumeConfig } from '../models/PriceModelVolumeConfig';
import { PricingType } from '../models/PricingType';
import { PrivateOfferConfigInfo } from '../models/PrivateOfferConfigInfo';
import { PrivateOfferDiscountType } from '../models/PrivateOfferDiscountType';
import { ProductDefaultOfferValues } from '../models/ProductDefaultOfferValues';
import { ProductInfo } from '../models/ProductInfo';
import { ProductProductType } from '../models/ProductProductType';
import { ProductTagConfig } from '../models/ProductTagConfig';
import { ProductType } from '../models/ProductType';
import { ProfessionalServicesQuotaPeriodView } from '../models/ProfessionalServicesQuotaPeriodView';
import { ProposeCosellReferralUpdateRequest } from '../models/ProposeCosellReferralUpdateRequest';
import { ReadinessNotifiedEntry } from '../models/ReadinessNotifiedEntry';
import { ReferralFundingRecommendation } from '../models/ReferralFundingRecommendation';
import { ReferralInfo } from '../models/ReferralInfo';
import { ReferralMetaInfo } from '../models/ReferralMetaInfo';
import { RefundableInvoice } from '../models/RefundableInvoice';
import { RegionalRate } from '../models/RegionalRate';
import { RevenueBillingModel } from '../models/RevenueBillingModel';
import { RevenueChannel } from '../models/RevenueChannel';
import { RevenueRecord } from '../models/RevenueRecord';
import { RevenueRecordDetail } from '../models/RevenueRecordDetail';
import { RevenueRecordInfo } from '../models/RevenueRecordInfo';
import { RevenueRecordTaxReceipt } from '../models/RevenueRecordTaxReceipt';
import { RevenueReport } from '../models/RevenueReport';
import { RevenueReportSeriesPoint } from '../models/RevenueReportSeriesPoint';
import { RevenueReportType } from '../models/RevenueReportType';
import { RoleGroupOption } from '../models/RoleGroupOption';
import { RoleGroupRecipient } from '../models/RoleGroupRecipient';
import { SSOConfigInfo } from '../models/SSOConfigInfo';
import { SSOConnectionInfo } from '../models/SSOConnectionInfo';
import { SearchResponse } from '../models/SearchResponse';
import { SearchResultItem } from '../models/SearchResultItem';
import { SearchTag } from '../models/SearchTag';
import { SearchTagType } from '../models/SearchTagType';
import { SendEngagementInvitationRequest } from '../models/SendEngagementInvitationRequest';
import { ServicecontrolReportError } from '../models/ServicecontrolReportError';
import { ServicecontrolReportResponse } from '../models/ServicecontrolReportResponse';
import { ServicecontrolStatus } from '../models/ServicecontrolStatus';
import { SharedBatchCreateCosellReferralsRequest } from '../models/SharedBatchCreateCosellReferralsRequest';
import { SnowflakeDisbursementDetail } from '../models/SnowflakeDisbursementDetail';
import { SnowflakeInvoiceDetail } from '../models/SnowflakeInvoiceDetail';
import { SnowflakeListingAccess } from '../models/SnowflakeListingAccess';
import { SnowflakeListingPricingPlan } from '../models/SnowflakeListingPricingPlan';
import { SnowflakeMarketplaceBuyer } from '../models/SnowflakeMarketplaceBuyer';
import { SnowflakeMarketplaceOffer } from '../models/SnowflakeMarketplaceOffer';
import { SnowflakeMarketplaceOfferAttachment } from '../models/SnowflakeMarketplaceOfferAttachment';
import { SnowflakeMarketplaceOfferOneTimeOverride } from '../models/SnowflakeMarketplaceOfferOneTimeOverride';
import { SnowflakeMarketplaceOfferPaymentTerms } from '../models/SnowflakeMarketplaceOfferPaymentTerms';
import { SnowflakeMarketplaceOfferPricingPlanDetails } from '../models/SnowflakeMarketplaceOfferPricingPlanDetails';
import { SnowflakeMarketplaceOfferTermsOfService } from '../models/SnowflakeMarketplaceOfferTermsOfService';
import { SnowflakeMarketplacePlanInstallment } from '../models/SnowflakeMarketplacePlanInstallment';
import { SnowflakeMarketplacePlanInstallmentSchedule } from '../models/SnowflakeMarketplacePlanInstallmentSchedule';
import { SnowflakeMarketplacePricingPlanUsageDetails } from '../models/SnowflakeMarketplacePricingPlanUsageDetails';
import { SnowflakeMarketplaceProduct } from '../models/SnowflakeMarketplaceProduct';
import { SnowflakeMarketplaceProductDefaultPricingPlan } from '../models/SnowflakeMarketplaceProductDefaultPricingPlan';
import { SnowflakeMarketplaceProductDetailedTargetAccount } from '../models/SnowflakeMarketplaceProductDetailedTargetAccount';
import { SnowflakeMarketplaceProductMetadata } from '../models/SnowflakeMarketplaceProductMetadata';
import { SnowflakeMarketplaceProductPricingPlan } from '../models/SnowflakeMarketplaceProductPricingPlan';
import { SnowflakeMarketplaceProductType } from '../models/SnowflakeMarketplaceProductType';
import { SnowflakeMarketplaceTrialDetails } from '../models/SnowflakeMarketplaceTrialDetails';
import { SnowflakeMeteringCharge } from '../models/SnowflakeMeteringCharge';
import { SnowflakeProviderUsageCharge } from '../models/SnowflakeProviderUsageCharge';
import { StripeBalanceTransaction } from '../models/StripeBalanceTransaction';
import { StripeBalanceTransactionFeeDetail } from '../models/StripeBalanceTransactionFeeDetail';
import { StripeCustomer } from '../models/StripeCustomer';
import { StripeCustomerAddress } from '../models/StripeCustomerAddress';
import { StripeDispute } from '../models/StripeDispute';
import { StripeError } from '../models/StripeError';
import { StripePaymentIntent } from '../models/StripePaymentIntent';
import { StripePaymentIntentStatus } from '../models/StripePaymentIntentStatus';
import { StripePaymentMethod } from '../models/StripePaymentMethod';
import { StripePaymentMethodBACSDebit } from '../models/StripePaymentMethodBACSDebit';
import { StripePaymentMethodCard } from '../models/StripePaymentMethodCard';
import { StripePaymentMethodSEPADebit } from '../models/StripePaymentMethodSEPADebit';
import { StripePaymentMethodUSBankAccount } from '../models/StripePaymentMethodUSBankAccount';
import { StripeProduct } from '../models/StripeProduct';
import { StripeProductMarketingFeature } from '../models/StripeProductMarketingFeature';
import { StripeProductPackageDimensions } from '../models/StripeProductPackageDimensions';
import { StripeRefund } from '../models/StripeRefund';
import { StripeRefundDestinationDetails } from '../models/StripeRefundDestinationDetails';
import { StripeRefundDestinationDetailsCard } from '../models/StripeRefundDestinationDetailsCard';
import { StripeRefundDestinationDetailsUSBankTransfer } from '../models/StripeRefundDestinationDetailsUSBankTransfer';
import { StripeRefundStatus } from '../models/StripeRefundStatus';
import { StructsAwsDenialReason } from '../models/StructsAwsDenialReason';
import { StructsAwsMcpActionType } from '../models/StructsAwsMcpActionType';
import { StructsBatchPreviewCosellReferralsRequest } from '../models/StructsBatchPreviewCosellReferralsRequest';
import { StructsBiStrMap } from '../models/StructsBiStrMap';
import { StructsCommissionLifecycleAction } from '../models/StructsCommissionLifecycleAction';
import { StructsCommissionLifecycleState } from '../models/StructsCommissionLifecycleState';
import { StructsCosellAOMirroringConfig } from '../models/StructsCosellAOMirroringConfig';
import { StructsCosellAceHubspotConfigInfo } from '../models/StructsCosellAceHubspotConfigInfo';
import { StructsCosellAceSalesforceConfigInfo } from '../models/StructsCosellAceSalesforceConfigInfo';
import { StructsCosellAgentAccessMode } from '../models/StructsCosellAgentAccessMode';
import { StructsCosellAgentConfigInfo } from '../models/StructsCosellAgentConfigInfo';
import { StructsCosellAgentCustomSkill } from '../models/StructsCosellAgentCustomSkill';
import { StructsCosellAgentIntegration } from '../models/StructsCosellAgentIntegration';
import { StructsCosellAgentKnowledgeBase } from '../models/StructsCosellAgentKnowledgeBase';
import { StructsCosellAgentMode } from '../models/StructsCosellAgentMode';
import { StructsCosellAutoShareConfig } from '../models/StructsCosellAutoShareConfig';
import { StructsCosellAutoShareHubspotListConfig } from '../models/StructsCosellAutoShareHubspotListConfig';
import { StructsCosellAutoUpdateAccountCondition } from '../models/StructsCosellAutoUpdateAccountCondition';
import { StructsCosellAutoUpdateAccountConfig } from '../models/StructsCosellAutoUpdateAccountConfig';
import { StructsCosellAutoUpdateContactConfig } from '../models/StructsCosellAutoUpdateContactConfig';
import { StructsCosellAutoUpdateOppCondition } from '../models/StructsCosellAutoUpdateOppCondition';
import { StructsCosellAutoUpdateOppConfig } from '../models/StructsCosellAutoUpdateOppConfig';
import { StructsCosellAwsAccountMappingConfig } from '../models/StructsCosellAwsAccountMappingConfig';
import { StructsCosellConfigInfo } from '../models/StructsCosellConfigInfo';
import { StructsCosellFieldMapping } from '../models/StructsCosellFieldMapping';
import { StructsCosellFillerConfigInfo } from '../models/StructsCosellFillerConfigInfo';
import { StructsCosellFillerFieldMappingInfo } from '../models/StructsCosellFillerFieldMappingInfo';
import { StructsCosellMicrosoftHubspotConfigInfo } from '../models/StructsCosellMicrosoftHubspotConfigInfo';
import { StructsCosellMicrosoftSalesforceConfigInfo } from '../models/StructsCosellMicrosoftSalesforceConfigInfo';
import { StructsCosellPairConfigInfo } from '../models/StructsCosellPairConfigInfo';
import { StructsFundingApplicationFieldMappingConfigInfo } from '../models/StructsFundingApplicationFieldMappingConfigInfo';
import { StructsFundingApplicationFieldMappingInfo } from '../models/StructsFundingApplicationFieldMappingInfo';
import { StructsFundingApplicationFieldMappingIssue } from '../models/StructsFundingApplicationFieldMappingIssue';
import { StructsFundingApplicationFieldMappingPreviewContextKey } from '../models/StructsFundingApplicationFieldMappingPreviewContextKey';
import { StructsFundingApplicationFieldMappingPreviewRequest } from '../models/StructsFundingApplicationFieldMappingPreviewRequest';
import { StructsFundingApplicationFieldMappingPreviewResponse } from '../models/StructsFundingApplicationFieldMappingPreviewResponse';
import { StructsFundingApplicationFieldMappingPreviewResult } from '../models/StructsFundingApplicationFieldMappingPreviewResult';
import { StructsFundingApplicationInfo } from '../models/StructsFundingApplicationInfo';
import { StructsGcpMarketplaceCotermAlignment } from '../models/StructsGcpMarketplaceCotermAlignment';
import { StructsGcpMarketplacePaymentRecurrence } from '../models/StructsGcpMarketplacePaymentRecurrence';
import { StructsGcpOfferDataSource } from '../models/StructsGcpOfferDataSource';
import { StructsGcpRevenuePayout } from '../models/StructsGcpRevenuePayout';
import { StructsHubSpotListFilter } from '../models/StructsHubSpotListFilter';
import { StructsHubspotListFilterBranch } from '../models/StructsHubspotListFilterBranch';
import { StructsHubspotListFilterOption } from '../models/StructsHubspotListFilterOption';
import { StructsLeadInfo } from '../models/StructsLeadInfo';
import { StructsNavigationItemID } from '../models/StructsNavigationItemID';
import { StructsOracleCceDecisionState } from '../models/StructsOracleCceDecisionState';
import { StructsOracleCceDecisionType } from '../models/StructsOracleCceDecisionType';
import { StructsOracleCceOutcomeType } from '../models/StructsOracleCceOutcomeType';
import { StructsPartnerConnectionSearchResult } from '../models/StructsPartnerConnectionSearchResult';
import { StructsPredictQualityScoreRequest } from '../models/StructsPredictQualityScoreRequest';
import { StructsPredictQualityScoreResponse } from '../models/StructsPredictQualityScoreResponse';
import { StructsPredictedQualityScoreSnapshot } from '../models/StructsPredictedQualityScoreSnapshot';
import { StructsQualityScoreDimension } from '../models/StructsQualityScoreDimension';
import { StructsQualityScoreFix } from '../models/StructsQualityScoreFix';
import { StructsQualityScoreGateIssue } from '../models/StructsQualityScoreGateIssue';
import { StructsQuotaUnit } from '../models/StructsQuotaUnit';
import { StructsServiceID } from '../models/StructsServiceID';
import { StructsSugerAttributionRole } from '../models/StructsSugerAttributionRole';
import { StructsSugerCommissionGuardrailReason } from '../models/StructsSugerCommissionGuardrailReason';
import { StructsSugerDealRole } from '../models/StructsSugerDealRole';
import { StructsSugerRevenueShareModel } from '../models/StructsSugerRevenueShareModel';
import { StructsSupportContentOperation } from '../models/StructsSupportContentOperation';
import { StructsValidateFundingApplicationRequest } from '../models/StructsValidateFundingApplicationRequest';
import { StructsValidateFundingApplicationResponse } from '../models/StructsValidateFundingApplicationResponse';
import { StructsValidateReferralFieldError } from '../models/StructsValidateReferralFieldError';
import { StructsValidateReferralRequest } from '../models/StructsValidateReferralRequest';
import { StructsValidateReferralResponse } from '../models/StructsValidateReferralResponse';
import { SugerAddress } from '../models/SugerAddress';
import { SugerCoSellPartnerInput } from '../models/SugerCoSellPartnerInput';
import { SugerCollaborationContext } from '../models/SugerCollaborationContext';
import { SugerCommissionPreview } from '../models/SugerCommissionPreview';
import { SugerContact } from '../models/SugerContact';
import { SugerContacts } from '../models/SugerContacts';
import { SugerCosellAgentFact } from '../models/SugerCosellAgentFact';
import { SugerCosellAgentOwner } from '../models/SugerCosellAgentOwner';
import { SugerCosellConversation } from '../models/SugerCosellConversation';
import { SugerCosellConversationSource } from '../models/SugerCosellConversationSource';
import { SugerCustomerContact } from '../models/SugerCustomerContact';
import { SugerCustomerInfo } from '../models/SugerCustomerInfo';
import { SugerDealDetails } from '../models/SugerDealDetails';
import { SugerDealRegistrationContact } from '../models/SugerDealRegistrationContact';
import { SugerDealRegistrationDraft } from '../models/SugerDealRegistrationDraft';
import { SugerDealRegistrationSlackSource } from '../models/SugerDealRegistrationSlackSource';
import { SugerDealRegistrationSourceObject } from '../models/SugerDealRegistrationSourceObject';
import { SugerInvitedByInfo } from '../models/SugerInvitedByInfo';
import { SugerOnBehalfConfirmation } from '../models/SugerOnBehalfConfirmation';
import { SugerOnBehalfConfirmationState } from '../models/SugerOnBehalfConfirmationState';
import { SugerOnBehalfRegistration } from '../models/SugerOnBehalfRegistration';
import { SugerOpportunity } from '../models/SugerOpportunity';
import { SugerOpportunityRegistrationTemplate } from '../models/SugerOpportunityRegistrationTemplate';
import { SugerPartnerActionToken } from '../models/SugerPartnerActionToken';
import { SugerPartnerRecipientMode } from '../models/SugerPartnerRecipientMode';
import { SugerPublicRegistration } from '../models/SugerPublicRegistration';
import { SugerRegistrationSource } from '../models/SugerRegistrationSource';
import { SugerRevenueShareTerms } from '../models/SugerRevenueShareTerms';
import { SugerTeamMember } from '../models/SugerTeamMember';
import { SupportTicket } from '../models/SupportTicket';
import { SupportTicketAttachment } from '../models/SupportTicketAttachment';
import { SupportTicketAttachmentURL } from '../models/SupportTicketAttachmentURL';
import { SupportTicketComment } from '../models/SupportTicketComment';
import { SupportTicketCommentDetail } from '../models/SupportTicketCommentDetail';
import { SupportTicketFrame } from '../models/SupportTicketFrame';
import { SupportTicketImage } from '../models/SupportTicketImage';
import { SupportTicketPriority } from '../models/SupportTicketPriority';
import { SupportTicketStatus } from '../models/SupportTicketStatus';
import { SupportTicketTaskType } from '../models/SupportTicketTaskType';
import { SupportTicketUser } from '../models/SupportTicketUser';
import { TemporalWorkflowAttr } from '../models/TemporalWorkflowAttr';
import { ThirdPartySolution } from '../models/ThirdPartySolution';
import { ThirdPartySolutionLookupResponse } from '../models/ThirdPartySolutionLookupResponse';
import { TimeUnit } from '../models/TimeUnit';
import { TrackEvent } from '../models/TrackEvent';
import { TrackEventActionType } from '../models/TrackEventActionType';
import { TrialConfig } from '../models/TrialConfig';
import { TypesAceOpportunityV2 } from '../models/TypesAceOpportunityV2';
import { TypesBenefitAllocation } from '../models/TypesBenefitAllocation';
import { TypesBenefitApplication } from '../models/TypesBenefitApplication';
import { TypesCustomerContact } from '../models/TypesCustomerContact';
import { TypesCustomerDetails } from '../models/TypesCustomerDetails';
import { TypesCustomerInfo } from '../models/TypesCustomerInfo';
import { TypesEngagementInvitation } from '../models/TypesEngagementInvitation';
import { TypesEngagementInvitationPayload } from '../models/TypesEngagementInvitationPayload';
import { TypesEntitlement } from '../models/TypesEntitlement';
import { TypesEntitlementValue } from '../models/TypesEntitlementValue';
import { TypesGCPCustomerContact } from '../models/TypesGCPCustomerContact';
import { TypesGCPMoney } from '../models/TypesGCPMoney';
import { TypesGCPOppoStage } from '../models/TypesGCPOppoStage';
import { TypesGCPOppoState } from '../models/TypesGCPOppoState';
import { TypesGcpCosellAddress } from '../models/TypesGcpCosellAddress';
import { TypesGcpCosellDate } from '../models/TypesGcpCosellDate';
import { TypesInsights } from '../models/TypesInsights';
import { TypesIsvSolutionConnectInfo } from '../models/TypesIsvSolutionConnectInfo';
import { TypesLeadAddress } from '../models/TypesLeadAddress';
import { TypesOpportunity } from '../models/TypesOpportunity';
import { TypesOpportunityInfo } from '../models/TypesOpportunityInfo';
import { TypesOpportunityLine } from '../models/TypesOpportunityLine';
import { TypesOpportunityTeamMember } from '../models/TypesOpportunityTeamMember';
import { TypesPartnerInfo } from '../models/TypesPartnerInfo';
import { TypesPhoneNumber } from '../models/TypesPhoneNumber';
import { TypesProspectList } from '../models/TypesProspectList';
import { TypesQualificationInfo } from '../models/TypesQualificationInfo';
import { TypesRebateExtension } from '../models/TypesRebateExtension';
import { TypesReceiverAccount } from '../models/TypesReceiverAccount';
import { TypesSalesCycle } from '../models/TypesSalesCycle';
import { TypesShortCode } from '../models/TypesShortCode';
import { TypesUsageAllocation } from '../models/TypesUsageAllocation';
import { TypesUsageRecord } from '../models/TypesUsageRecord';
import { TypesUsageRecordResult } from '../models/TypesUsageRecordResult';
import { TypesUsageRecordResultStatus } from '../models/TypesUsageRecordResultStatus';
import { TypesWinLossInfo } from '../models/TypesWinLossInfo';
import { UnifiedCommit } from '../models/UnifiedCommit';
import { UnifiedDimension } from '../models/UnifiedDimension';
import { UnifiedPlan } from '../models/UnifiedPlan';
import { UnifiedPriceResult } from '../models/UnifiedPriceResult';
import { UnifiedTerm } from '../models/UnifiedTerm';
import { UniqueCountAggregationResult } from '../models/UniqueCountAggregationResult';
import { UpdateBillableMetricParams } from '../models/UpdateBillableMetricParams';
import { UpdateBuyerParams } from '../models/UpdateBuyerParams';
import { UpdateContactTagsRequest } from '../models/UpdateContactTagsRequest';
import { UpdateCreditWalletParam } from '../models/UpdateCreditWalletParam';
import { UpdateEntitlementPriceModelParams } from '../models/UpdateEntitlementPriceModelParams';
import { UpdateInvoiceInfoRequest } from '../models/UpdateInvoiceInfoRequest';
import { UpdateOnboardingInfoParams } from '../models/UpdateOnboardingInfoParams';
import { UpdateProductParams } from '../models/UpdateProductParams';
import { UpdateProductPriceRequest } from '../models/UpdateProductPriceRequest';
import { UpdateProductPriceResponse } from '../models/UpdateProductPriceResponse';
import { UpdateProductTargetingRequest } from '../models/UpdateProductTargetingRequest';
import { UpdateSupportTicketRequest } from '../models/UpdateSupportTicketRequest';
import { UsageAllocation } from '../models/UsageAllocation';
import { UsageAllocationTag } from '../models/UsageAllocationTag';
import { UsageCount } from '../models/UsageCount';
import { UsageMeteringConfigInfo } from '../models/UsageMeteringConfigInfo';
import { UsageMeteringDailyRecord } from '../models/UsageMeteringDailyRecord';
import { UsageMeteringDimensionMappingMode } from '../models/UsageMeteringDimensionMappingMode';
import { UsageMeteringDimensionMappingValue } from '../models/UsageMeteringDimensionMappingValue';
import { UsageRecordAggregated } from '../models/UsageRecordAggregated';
import { UsageRecordGroupSource } from '../models/UsageRecordGroupSource';
import { UsageRecordReportStatus } from '../models/UsageRecordReportStatus';
import { UserRole } from '../models/UserRole';
import { ValueType } from '../models/ValueType';
import { WorkExperience } from '../models/WorkExperience';
import { WorkloadEntitlement } from '../models/WorkloadEntitlement';
import { WorkloadEntitlementTerm } from '../models/WorkloadEntitlementTerm';
import { WorkloadMetaInfo } from '../models/WorkloadMetaInfo';
import { WorkloadOffer } from '../models/WorkloadOffer';
import { WorkloadProduct } from '../models/WorkloadProduct';

import { AIUsageApiRequestFactory, AIUsageApiResponseProcessor} from "../apis/AIUsageApi";
export class ObservableAIUsageApi {
    private requestFactory: AIUsageApiRequestFactory;
    private responseProcessor: AIUsageApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AIUsageApiRequestFactory,
        responseProcessor?: AIUsageApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AIUsageApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AIUsageApiResponseProcessor();
    }

    /**
     * Returns AI token usage records for the specified time range (max 90 days). Records are hourly aggregates that can be further grouped by the client. Supports pagination via limit and offset parameters.
     * get AI usage data
     * @param orgId Organization ID
     * @param startTime Start time (RFC3339 format)
     * @param endTime End time (RFC3339 format)
     * @param [limit] Maximum number of records to return (default: 1000, max: 10000)
     * @param [offset] Number of records to skip for pagination (default: 0)
     */
    public getAIUsageWithHttpInfo(orgId: string, startTime: string, endTime: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<GetAIUsageResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getAIUsage(orgId, startTime, endTime, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getAIUsageWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns AI token usage records for the specified time range (max 90 days). Records are hourly aggregates that can be further grouped by the client. Supports pagination via limit and offset parameters.
     * get AI usage data
     * @param orgId Organization ID
     * @param startTime Start time (RFC3339 format)
     * @param endTime End time (RFC3339 format)
     * @param [limit] Maximum number of records to return (default: 1000, max: 10000)
     * @param [offset] Number of records to skip for pagination (default: 0)
     */
    public getAIUsage(orgId: string, startTime: string, endTime: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<GetAIUsageResponse> {
        return this.getAIUsageWithHttpInfo(orgId, startTime, endTime, limit, offset, _options).pipe(map((apiResponse: HttpInfo<GetAIUsageResponse>) => apiResponse.data));
    }

}

import { APIApiRequestFactory, APIApiResponseProcessor} from "../apis/APIApi";
export class ObservableAPIApi {
    private requestFactory: APIApiRequestFactory;
    private responseProcessor: APIApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: APIApiRequestFactory,
        responseProcessor?: APIApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new APIApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new APIApiResponseProcessor();
    }

    /**
     * Get the API client by ID.
     * get api client
     * @param orgId Organization ID
     * @param apiClientId API client ID
     */
    public getApiClientWithHttpInfo(orgId: string, apiClientId: string, _options?: ConfigurationOptions): Observable<HttpInfo<LibIdentityApiClient>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getApiClient(orgId, apiClientId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getApiClientWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the API client by ID.
     * get api client
     * @param orgId Organization ID
     * @param apiClientId API client ID
     */
    public getApiClient(orgId: string, apiClientId: string, _options?: ConfigurationOptions): Observable<LibIdentityApiClient> {
        return this.getApiClientWithHttpInfo(orgId, apiClientId, _options).pipe(map((apiResponse: HttpInfo<LibIdentityApiClient>) => apiResponse.data));
    }

    /**
     * List all API clients in the given organization.
     * list api clients
     * @param orgId Organization ID
     */
    public listApiClientsWithHttpInfo(orgId: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<LibIdentityApiClient>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listApiClients(orgId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listApiClientsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List all API clients in the given organization.
     * list api clients
     * @param orgId Organization ID
     */
    public listApiClients(orgId: string, _options?: ConfigurationOptions): Observable<Array<LibIdentityApiClient>> {
        return this.listApiClientsWithHttpInfo(orgId, _options).pipe(map((apiResponse: HttpInfo<Array<LibIdentityApiClient>>) => apiResponse.data));
    }

}

import { AuditingApiRequestFactory, AuditingApiResponseProcessor} from "../apis/AuditingApi";
export class ObservableAuditingApi {
    private requestFactory: AuditingApiRequestFactory;
    private responseProcessor: AuditingApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: AuditingApiRequestFactory,
        responseProcessor?: AuditingApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new AuditingApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new AuditingApiResponseProcessor();
    }

    /**
     * Query auditing events with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query auditing events
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default: 10, max: 1000)
     * @param [pageNumber] Page number (default: 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; event_type \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,event_type:asc\&#39; or \&#39;-creation_time,event_type\&#39;)
     */
    public queryAuditingEventsWithHttpInfo(orgId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseAuditingEvent>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.queryAuditingEvents(orgId, pageSize, pageNumber, q, s, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.queryAuditingEventsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Query auditing events with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query auditing events
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default: 10, max: 1000)
     * @param [pageNumber] Page number (default: 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; event_type \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,event_type:asc\&#39; or \&#39;-creation_time,event_type\&#39;)
     */
    public queryAuditingEvents(orgId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseAuditingEvent> {
        return this.queryAuditingEventsWithHttpInfo(orgId, pageSize, pageNumber, q, s, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseAuditingEvent>) => apiResponse.data));
    }

}

import { BillingApiRequestFactory, BillingApiResponseProcessor} from "../apis/BillingApi";
export class ObservableBillingApi {
    private requestFactory: BillingApiRequestFactory;
    private responseProcessor: BillingApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: BillingApiRequestFactory,
        responseProcessor?: BillingApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new BillingApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new BillingApiResponseProcessor();
    }

    /**
     * create refund on the payment transaction, support partial refunds multiple times.
     * create refund
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param paymentTransactionId Payment transaction ID
     * @param amount Refund amount
     */
    public createRefundWithHttpInfo(orgId: string, buyerId: string, paymentTransactionId: string, amount: number, _options?: ConfigurationOptions): Observable<HttpInfo<BillingPaymentTransaction>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createRefund(orgId, buyerId, paymentTransactionId, amount, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createRefundWithHttpInfo(rsp)));
            }));
    }

    /**
     * create refund on the payment transaction, support partial refunds multiple times.
     * create refund
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param paymentTransactionId Payment transaction ID
     * @param amount Refund amount
     */
    public createRefund(orgId: string, buyerId: string, paymentTransactionId: string, amount: number, _options?: ConfigurationOptions): Observable<BillingPaymentTransaction> {
        return this.createRefundWithHttpInfo(orgId, buyerId, paymentTransactionId, amount, _options).pipe(map((apiResponse: HttpInfo<BillingPaymentTransaction>) => apiResponse.data));
    }

    /**
     * Get the invoice by ID
     * get invoice
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     */
    public getInvoiceWithHttpInfo(orgId: string, invoiceId: string, _options?: ConfigurationOptions): Observable<HttpInfo<BillingInvoice>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getInvoice(orgId, invoiceId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getInvoiceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the invoice by ID
     * get invoice
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     */
    public getInvoice(orgId: string, invoiceId: string, _options?: ConfigurationOptions): Observable<BillingInvoice> {
        return this.getInvoiceWithHttpInfo(orgId, invoiceId, _options).pipe(map((apiResponse: HttpInfo<BillingInvoice>) => apiResponse.data));
    }

    /**
     * Issue the invoice immediately. It can be used for manual issue or reissue invoice.
     * issue invoice
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     * @param [contactIds] List of Contact IDs
     */
    public issueInvoiceWithHttpInfo(orgId: string, invoiceId: string, contactIds?: Array<string>, _options?: ConfigurationOptions): Observable<HttpInfo<BillingInvoice>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.issueInvoice(orgId, invoiceId, contactIds, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.issueInvoiceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Issue the invoice immediately. It can be used for manual issue or reissue invoice.
     * issue invoice
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     * @param [contactIds] List of Contact IDs
     */
    public issueInvoice(orgId: string, invoiceId: string, contactIds?: Array<string>, _options?: ConfigurationOptions): Observable<BillingInvoice> {
        return this.issueInvoiceWithHttpInfo(orgId, invoiceId, contactIds, _options).pipe(map((apiResponse: HttpInfo<BillingInvoice>) => apiResponse.data));
    }

    /**
     * List the organization\'s invoices, optionally filtered by entitlement, buyer and status. limit and offset are not applied: every matching invoice is returned.
     * list invoices
     * @param orgId Organization ID
     * @param [entitlementId] Optional, filter by the entitlement ID
     * @param [buyerId] Optional, filter by the given buyer ID
     * @param [status] Optional, filter by invoice status (case-insensitive); if not provided, invoices of every status are returned
     * @param [limit] Not applied; every matching invoice is returned
     * @param [offset] Not applied; every matching invoice is returned
     */
    public listInvoicesWithHttpInfo(orgId: string, entitlementId?: string, buyerId?: string, status?: 'DRAFT' | 'FINALIZED' | 'PAID' | 'WRITTEN_OFF' | 'CANCELED' | 'DELETED' | '', limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<BillingInvoice>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listInvoices(orgId, entitlementId, buyerId, status, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listInvoicesWithHttpInfo(rsp)));
            }));
    }

    /**
     * List the organization\'s invoices, optionally filtered by entitlement, buyer and status. limit and offset are not applied: every matching invoice is returned.
     * list invoices
     * @param orgId Organization ID
     * @param [entitlementId] Optional, filter by the entitlement ID
     * @param [buyerId] Optional, filter by the given buyer ID
     * @param [status] Optional, filter by invoice status (case-insensitive); if not provided, invoices of every status are returned
     * @param [limit] Not applied; every matching invoice is returned
     * @param [offset] Not applied; every matching invoice is returned
     */
    public listInvoices(orgId: string, entitlementId?: string, buyerId?: string, status?: 'DRAFT' | 'FINALIZED' | 'PAID' | 'WRITTEN_OFF' | 'CANCELED' | 'DELETED' | '', limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<Array<BillingInvoice>> {
        return this.listInvoicesWithHttpInfo(orgId, entitlementId, buyerId, status, limit, offset, _options).pipe(map((apiResponse: HttpInfo<Array<BillingInvoice>>) => apiResponse.data));
    }

    /**
     * List payment transactions with pagination and filters
     * list payment transactions
     * @param orgId Organization ID
     * @param [buyerId] Optional, filter by the given buyer ID
     * @param [entitlementId] Optional, filter by the given entitlement ID
     * @param [invoiceId] Optional, filter by the given invoice ID
     * @param [status] Optional, filter by status
     * @param [type] Optional, filter by transaction type
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listPaymentTransactionsWithHttpInfo(orgId: string, buyerId?: string, entitlementId?: string, invoiceId?: string, status?: 'PENDING' | 'PROCESSING' | 'SUCCESS' | 'FAILED', type?: 'CHARGE' | 'REFUND' | 'CREDIT_MEMO', limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<PaymentTransactionListPaymentTransactionsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listPaymentTransactions(orgId, buyerId, entitlementId, invoiceId, status, type, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listPaymentTransactionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List payment transactions with pagination and filters
     * list payment transactions
     * @param orgId Organization ID
     * @param [buyerId] Optional, filter by the given buyer ID
     * @param [entitlementId] Optional, filter by the given entitlement ID
     * @param [invoiceId] Optional, filter by the given invoice ID
     * @param [status] Optional, filter by status
     * @param [type] Optional, filter by transaction type
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listPaymentTransactions(orgId: string, buyerId?: string, entitlementId?: string, invoiceId?: string, status?: 'PENDING' | 'PROCESSING' | 'SUCCESS' | 'FAILED', type?: 'CHARGE' | 'REFUND' | 'CREDIT_MEMO', limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<PaymentTransactionListPaymentTransactionsResponse> {
        return this.listPaymentTransactionsWithHttpInfo(orgId, buyerId, entitlementId, invoiceId, status, type, limit, offset, _options).pipe(map((apiResponse: HttpInfo<PaymentTransactionListPaymentTransactionsResponse>) => apiResponse.data));
    }

    /**
     * list refunds of the payment transactions.
     * list refunds
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param paymentTransactionId Payment transaction ID
     */
    public listRefundOfPaymentTransactionWithHttpInfo(orgId: string, buyerId: string, paymentTransactionId: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<BillingPaymentTransaction>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listRefundOfPaymentTransaction(orgId, buyerId, paymentTransactionId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listRefundOfPaymentTransactionWithHttpInfo(rsp)));
            }));
    }

    /**
     * list refunds of the payment transactions.
     * list refunds
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param paymentTransactionId Payment transaction ID
     */
    public listRefundOfPaymentTransaction(orgId: string, buyerId: string, paymentTransactionId: string, _options?: ConfigurationOptions): Observable<Array<BillingPaymentTransaction>> {
        return this.listRefundOfPaymentTransactionWithHttpInfo(orgId, buyerId, paymentTransactionId, _options).pipe(map((apiResponse: HttpInfo<Array<BillingPaymentTransaction>>) => apiResponse.data));
    }

    /**
     * Initiate the payment for the invoice immediately. It can be used for manual payment or retry payment.
     * pay invoice
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     */
    public payInvoiceWithHttpInfo(orgId: string, invoiceId: string, _options?: ConfigurationOptions): Observable<HttpInfo<BillingInvoice>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.payInvoice(orgId, invoiceId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.payInvoiceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Initiate the payment for the invoice immediately. It can be used for manual payment or retry payment.
     * pay invoice
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     */
    public payInvoice(orgId: string, invoiceId: string, _options?: ConfigurationOptions): Observable<BillingInvoice> {
        return this.payInvoiceWithHttpInfo(orgId, invoiceId, _options).pipe(map((apiResponse: HttpInfo<BillingInvoice>) => apiResponse.data));
    }

    /**
     * Returns the preview HTML content of the invoice issued email.
     * preview invoice email
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     */
    public previewInvoiceEmailWithHttpInfo(orgId: string, invoiceId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.previewInvoiceEmail(orgId, invoiceId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.previewInvoiceEmailWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the preview HTML content of the invoice issued email.
     * preview invoice email
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     */
    public previewInvoiceEmail(orgId: string, invoiceId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.previewInvoiceEmailWithHttpInfo(orgId, invoiceId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Update a draft invoice. Only dueDate, the overall discount (discountType and discountAmount) and memo can be updated.
     * update invoice info
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     * @param data Update Invoice Info Request Params
     */
    public updateInvoiceInfoWithHttpInfo(orgId: string, invoiceId: string, data: UpdateInvoiceInfoRequest, _options?: ConfigurationOptions): Observable<HttpInfo<BillingInvoiceInfo>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateInvoiceInfo(orgId, invoiceId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateInvoiceInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update a draft invoice. Only dueDate, the overall discount (discountType and discountAmount) and memo can be updated.
     * update invoice info
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     * @param data Update Invoice Info Request Params
     */
    public updateInvoiceInfo(orgId: string, invoiceId: string, data: UpdateInvoiceInfoRequest, _options?: ConfigurationOptions): Observable<BillingInvoiceInfo> {
        return this.updateInvoiceInfoWithHttpInfo(orgId, invoiceId, data, _options).pipe(map((apiResponse: HttpInfo<BillingInvoiceInfo>) => apiResponse.data));
    }

    /**
     * Void the invoice. It can be used for manual void or cancel the invoice.
     * void invoice
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     */
    public voidInvoiceWithHttpInfo(orgId: string, invoiceId: string, _options?: ConfigurationOptions): Observable<HttpInfo<BillingInvoice>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.voidInvoice(orgId, invoiceId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.voidInvoiceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Void the invoice. It can be used for manual void or cancel the invoice.
     * void invoice
     * @param orgId Organization ID
     * @param invoiceId Invoice ID
     */
    public voidInvoice(orgId: string, invoiceId: string, _options?: ConfigurationOptions): Observable<BillingInvoice> {
        return this.voidInvoiceWithHttpInfo(orgId, invoiceId, _options).pipe(map((apiResponse: HttpInfo<BillingInvoice>) => apiResponse.data));
    }

}

import { BuyerApiRequestFactory, BuyerApiResponseProcessor} from "../apis/BuyerApi";
export class ObservableBuyerApi {
    private requestFactory: BuyerApiRequestFactory;
    private responseProcessor: BuyerApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: BuyerApiRequestFactory,
        responseProcessor?: BuyerApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new BuyerApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new BuyerApiResponseProcessor();
    }

    /**
     * Close the given credit wallet, if it\'s a payment method, sync to payment provider too. Once closed, it can\'t be used for payment.
     * close credit wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param walletId Wallet ID
     */
    public closeCreditWalletWithHttpInfo(orgId: string, buyerId: string, walletId: string, _options?: ConfigurationOptions): Observable<HttpInfo<BillingWallet>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.closeCreditWallet(orgId, buyerId, walletId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.closeCreditWalletWithHttpInfo(rsp)));
            }));
    }

    /**
     * Close the given credit wallet, if it\'s a payment method, sync to payment provider too. Once closed, it can\'t be used for payment.
     * close credit wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param walletId Wallet ID
     */
    public closeCreditWallet(orgId: string, buyerId: string, walletId: string, _options?: ConfigurationOptions): Observable<BillingWallet> {
        return this.closeCreditWalletWithHttpInfo(orgId, buyerId, walletId, _options).pipe(map((apiResponse: HttpInfo<BillingWallet>) => apiResponse.data));
    }

    /**
     * Create a new buyer for Stripe or Adyen under the given organization. name, a partner of STRIPE or ADYEN, and paymentConfig.currency are required. For STRIPE, the buyer is linked to the Stripe customer given in stripeCustomerId (whose payment methods are saved as wallets), or a new Stripe customer is created; a stripeCustomerId or adyenCustomerId that another buyer already uses is rejected.
     * create buyer
     * @param orgId Organization ID
     * @param data CreateBuyerParams
     */
    public createBuyerWithHttpInfo(orgId: string, data: CreateBuyerParams, _options?: ConfigurationOptions): Observable<HttpInfo<IdentityBuyer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createBuyer(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createBuyerWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new buyer for Stripe or Adyen under the given organization. name, a partner of STRIPE or ADYEN, and paymentConfig.currency are required. For STRIPE, the buyer is linked to the Stripe customer given in stripeCustomerId (whose payment methods are saved as wallets), or a new Stripe customer is created; a stripeCustomerId or adyenCustomerId that another buyer already uses is rejected.
     * create buyer
     * @param orgId Organization ID
     * @param data CreateBuyerParams
     */
    public createBuyer(orgId: string, data: CreateBuyerParams, _options?: ConfigurationOptions): Observable<IdentityBuyer> {
        return this.createBuyerWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<IdentityBuyer>) => apiResponse.data));
    }

    /**
     * create a new credit wallet for the buyer.
     * create credit wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param request Request body
     */
    public createCreditWalletWithHttpInfo(orgId: string, buyerId: string, request: CreateCreditWalletParam, _options?: ConfigurationOptions): Observable<HttpInfo<BillingWallet>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createCreditWallet(orgId, buyerId, request, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createCreditWalletWithHttpInfo(rsp)));
            }));
    }

    /**
     * create a new credit wallet for the buyer.
     * create credit wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param request Request body
     */
    public createCreditWallet(orgId: string, buyerId: string, request: CreateCreditWalletParam, _options?: ConfigurationOptions): Observable<BillingWallet> {
        return this.createCreditWalletWithHttpInfo(orgId, buyerId, request, _options).pipe(map((apiResponse: HttpInfo<BillingWallet>) => apiResponse.data));
    }

    /**
     * delete a wallet of the buyer, if it\'s a payment method, sync to payment provider too.
     * delete buyer wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param walletId Wallet ID
     */
    public deleteBuyerWalletWithHttpInfo(orgId: string, buyerId: string, walletId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteBuyerWallet(orgId, buyerId, walletId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteBuyerWalletWithHttpInfo(rsp)));
            }));
    }

    /**
     * delete a wallet of the buyer, if it\'s a payment method, sync to payment provider too.
     * delete buyer wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param walletId Wallet ID
     */
    public deleteBuyerWallet(orgId: string, buyerId: string, walletId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.deleteBuyerWalletWithHttpInfo(orgId, buyerId, walletId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * get buyer by the given organization and buyer id.
     * get buyer
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     */
    public getBuyerWithHttpInfo(orgId: string, buyerId: string, _options?: ConfigurationOptions): Observable<HttpInfo<IdentityBuyer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBuyer(orgId, buyerId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBuyerWithHttpInfo(rsp)));
            }));
    }

    /**
     * get buyer by the given organization and buyer id.
     * get buyer
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     */
    public getBuyer(orgId: string, buyerId: string, _options?: ConfigurationOptions): Observable<IdentityBuyer> {
        return this.getBuyerWithHttpInfo(orgId, buyerId, _options).pipe(map((apiResponse: HttpInfo<IdentityBuyer>) => apiResponse.data));
    }

    /**
     * list all wallets of a buyer.
     * list buyer\'s wallets
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     */
    public listBuyerWalletsWithHttpInfo(orgId: string, buyerId: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<BillingWallet>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listBuyerWallets(orgId, buyerId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listBuyerWalletsWithHttpInfo(rsp)));
            }));
    }

    /**
     * list all wallets of a buyer.
     * list buyer\'s wallets
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     */
    public listBuyerWallets(orgId: string, buyerId: string, _options?: ConfigurationOptions): Observable<Array<BillingWallet>> {
        return this.listBuyerWalletsWithHttpInfo(orgId, buyerId, _options).pipe(map((apiResponse: HttpInfo<Array<BillingWallet>>) => apiResponse.data));
    }

    /**
     * List buyers under the given organization with pagination and optional filters. NOTE: limit defaults to 1000 — always pass one. Use QueryBuyers when you need to select fields, sort, or read fewer than a page.
     * list buyers
     * @param orgId Organization ID
     * @param [partner] filter by partner
     * @param [emailDomain] filter by email domain
     * @param [awsAccountId] filter by awsAccountId
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listBuyersWithHttpInfo(orgId: string, partner?: string, emailDomain?: string, awsAccountId?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<IdentityBuyer>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listBuyers(orgId, partner, emailDomain, awsAccountId, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listBuyersWithHttpInfo(rsp)));
            }));
    }

    /**
     * List buyers under the given organization with pagination and optional filters. NOTE: limit defaults to 1000 — always pass one. Use QueryBuyers when you need to select fields, sort, or read fewer than a page.
     * list buyers
     * @param orgId Organization ID
     * @param [partner] filter by partner
     * @param [emailDomain] filter by email domain
     * @param [awsAccountId] filter by awsAccountId
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listBuyers(orgId: string, partner?: string, emailDomain?: string, awsAccountId?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<Array<IdentityBuyer>> {
        return this.listBuyersWithHttpInfo(orgId, partner, emailDomain, awsAccountId, limit, offset, _options).pipe(map((apiResponse: HttpInfo<Array<IdentityBuyer>>) => apiResponse.data));
    }

    /**
     * Query buyers with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query buyers
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; partner \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;)
     */
    public queryBuyersWithHttpInfo(orgId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseOrmIdentityBuyer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.queryBuyers(orgId, pageSize, pageNumber, q, s, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.queryBuyersWithHttpInfo(rsp)));
            }));
    }

    /**
     * Query buyers with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query buyers
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; partner \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;)
     */
    public queryBuyers(orgId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseOrmIdentityBuyer> {
        return this.queryBuyersWithHttpInfo(orgId, pageSize, pageNumber, q, s, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseOrmIdentityBuyer>) => apiResponse.data));
    }

    /**
     * set a payment method wallet as buyer\'s default wallet.
     * set buyer default wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param walletId Wallet ID
     */
    public setBuyerDefaultWalletWithHttpInfo(orgId: string, buyerId: string, walletId: string, _options?: ConfigurationOptions): Observable<HttpInfo<IdentityBuyer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.setBuyerDefaultWallet(orgId, buyerId, walletId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.setBuyerDefaultWalletWithHttpInfo(rsp)));
            }));
    }

    /**
     * set a payment method wallet as buyer\'s default wallet.
     * set buyer default wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param walletId Wallet ID
     */
    public setBuyerDefaultWallet(orgId: string, buyerId: string, walletId: string, _options?: ConfigurationOptions): Observable<IdentityBuyer> {
        return this.setBuyerDefaultWalletWithHttpInfo(orgId, buyerId, walletId, _options).pipe(map((apiResponse: HttpInfo<IdentityBuyer>) => apiResponse.data));
    }

    /**
     * update buyer by the given organization and buyer id.
     * update buyer
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param data UpdateBuyerParams
     */
    public updateBuyerWithHttpInfo(orgId: string, buyerId: string, data: UpdateBuyerParams, _options?: ConfigurationOptions): Observable<HttpInfo<IdentityBuyer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateBuyer(orgId, buyerId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateBuyerWithHttpInfo(rsp)));
            }));
    }

    /**
     * update buyer by the given organization and buyer id.
     * update buyer
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param data UpdateBuyerParams
     */
    public updateBuyer(orgId: string, buyerId: string, data: UpdateBuyerParams, _options?: ConfigurationOptions): Observable<IdentityBuyer> {
        return this.updateBuyerWithHttpInfo(orgId, buyerId, data, _options).pipe(map((apiResponse: HttpInfo<IdentityBuyer>) => apiResponse.data));
    }

    /**
     * update startTime or expireTime of the wallet.
     * update credit wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param walletId Wallet ID
     * @param request Request body
     */
    public updateCreditWalletWithHttpInfo(orgId: string, buyerId: string, walletId: string, request: UpdateCreditWalletParam, _options?: ConfigurationOptions): Observable<HttpInfo<BillingWallet>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateCreditWallet(orgId, buyerId, walletId, request, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateCreditWalletWithHttpInfo(rsp)));
            }));
    }

    /**
     * update startTime or expireTime of the wallet.
     * update credit wallet
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param walletId Wallet ID
     * @param request Request body
     */
    public updateCreditWallet(orgId: string, buyerId: string, walletId: string, request: UpdateCreditWalletParam, _options?: ConfigurationOptions): Observable<BillingWallet> {
        return this.updateCreditWalletWithHttpInfo(orgId, buyerId, walletId, request, _options).pipe(map((apiResponse: HttpInfo<BillingWallet>) => apiResponse.data));
    }

}

import { ContactApiRequestFactory, ContactApiResponseProcessor} from "../apis/ContactApi";
export class ObservableContactApi {
    private requestFactory: ContactApiRequestFactory;
    private responseProcessor: ContactApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ContactApiRequestFactory,
        responseProcessor?: ContactApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ContactApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ContactApiResponseProcessor();
    }

    /**
     * add contact to buyer by the given organization, buyer id and contact id.
     * add contact to buyer
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param contactId Contact ID
     */
    public addContactToBuyerWithHttpInfo(orgId: string, buyerId: string, contactId: string, _options?: ConfigurationOptions): Observable<HttpInfo<IdentityBuyer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.addContactToBuyer(orgId, buyerId, contactId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.addContactToBuyerWithHttpInfo(rsp)));
            }));
    }

    /**
     * add contact to buyer by the given organization, buyer id and contact id.
     * add contact to buyer
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param contactId Contact ID
     */
    public addContactToBuyer(orgId: string, buyerId: string, contactId: string, _options?: ConfigurationOptions): Observable<IdentityBuyer> {
        return this.addContactToBuyerWithHttpInfo(orgId, buyerId, contactId, _options).pipe(map((apiResponse: HttpInfo<IdentityBuyer>) => apiResponse.data));
    }

    /**
     * Add the contact to the offer\'s contacts. Both the offer and the contact must exist in the organization. Adding a contact that is already on the offer changes nothing.
     * add contact to offer
     * @param orgId Organization ID
     * @param contactId Contact ID
     * @param offerId Offer ID
     */
    public addContactToOfferWithHttpInfo(orgId: string, contactId: string, offerId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.addContactToOffer(orgId, contactId, offerId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.addContactToOfferWithHttpInfo(rsp)));
            }));
    }

    /**
     * Add the contact to the offer\'s contacts. Both the offer and the contact must exist in the organization. Adding a contact that is already on the offer changes nothing.
     * add contact to offer
     * @param orgId Organization ID
     * @param contactId Contact ID
     * @param offerId Offer ID
     */
    public addContactToOffer(orgId: string, contactId: string, offerId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.addContactToOfferWithHttpInfo(orgId, contactId, offerId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Create up to 100 contacts under the given organization. Every contact needs an emailAddress; more than 100 contacts, or a contact without an emailAddress, returns 400. If an email address already exists, return the existing contact. Contacts are created one at a time in order, so a contact without an emailAddress or an error partway through leaves the contacts before it created.
     * batch create contacts
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public batchCreateContactsWithHttpInfo(orgId: string, data: Array<IdentityContact>, _options?: ConfigurationOptions): Observable<HttpInfo<Array<Array<IdentityContact>>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.batchCreateContacts(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.batchCreateContactsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create up to 100 contacts under the given organization. Every contact needs an emailAddress; more than 100 contacts, or a contact without an emailAddress, returns 400. If an email address already exists, return the existing contact. Contacts are created one at a time in order, so a contact without an emailAddress or an error partway through leaves the contacts before it created.
     * batch create contacts
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public batchCreateContacts(orgId: string, data: Array<IdentityContact>, _options?: ConfigurationOptions): Observable<Array<Array<IdentityContact>>> {
        return this.batchCreateContactsWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<Array<Array<IdentityContact>>>) => apiResponse.data));
    }

    /**
     * Create a contact under the given organization. emailAddress is required (400 without it) and is stored in lower case. If the email address already exists, return the existing contact.
     * create contact
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public createContactWithHttpInfo(orgId: string, data: IdentityContact, _options?: ConfigurationOptions): Observable<HttpInfo<IdentityContact>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createContact(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createContactWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a contact under the given organization. emailAddress is required (400 without it) and is stored in lower case. If the email address already exists, return the existing contact.
     * create contact
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public createContact(orgId: string, data: IdentityContact, _options?: ConfigurationOptions): Observable<IdentityContact> {
        return this.createContactWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<IdentityContact>) => apiResponse.data));
    }

    /**
     * Get the Contact by the given contact ID.
     * get contact
     * @param orgId Organization ID
     * @param contactId Contact ID
     */
    public getContactWithHttpInfo(orgId: string, contactId: string, _options?: ConfigurationOptions): Observable<HttpInfo<IdentityContact>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getContact(orgId, contactId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getContactWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the Contact by the given contact ID.
     * get contact
     * @param orgId Organization ID
     * @param contactId Contact ID
     */
    public getContact(orgId: string, contactId: string, _options?: ConfigurationOptions): Observable<IdentityContact> {
        return this.getContactWithHttpInfo(orgId, contactId, _options).pipe(map((apiResponse: HttpInfo<IdentityContact>) => apiResponse.data));
    }

    /**
     * List all contacts under the given organization. If contactIds parameter is provided, return only those specific contacts. Results come back in no particular order and this operation takes no sort parameter, so it cannot answer \"top N by ...\" questions; QueryContacts covers ordering, numeric comparisons, and the co-sell metric fields such as open pipeline.
     * list contacts
     * @param orgId Organization ID
     * @param [contactIds] Comma-separated list of contact IDs to fetch specific contacts, up to 100 IDs
     * @param [emailDomain] Email domain to filter contacts
     * @param [keyword] Keyword to search contacts by name or email, at most 100 bytes
     * @param [limit] List pagination size, default 1000, max value is 1000 (ignored when contactIds is provided)
     * @param [offset] List pagination offset, default 0 (ignored when contactIds is provided)
     */
    public listContactsWithHttpInfo(orgId: string, contactIds?: string, emailDomain?: string, keyword?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<IdentityContact>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listContacts(orgId, contactIds, emailDomain, keyword, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listContactsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List all contacts under the given organization. If contactIds parameter is provided, return only those specific contacts. Results come back in no particular order and this operation takes no sort parameter, so it cannot answer \"top N by ...\" questions; QueryContacts covers ordering, numeric comparisons, and the co-sell metric fields such as open pipeline.
     * list contacts
     * @param orgId Organization ID
     * @param [contactIds] Comma-separated list of contact IDs to fetch specific contacts, up to 100 IDs
     * @param [emailDomain] Email domain to filter contacts
     * @param [keyword] Keyword to search contacts by name or email, at most 100 bytes
     * @param [limit] List pagination size, default 1000, max value is 1000 (ignored when contactIds is provided)
     * @param [offset] List pagination offset, default 0 (ignored when contactIds is provided)
     */
    public listContacts(orgId: string, contactIds?: string, emailDomain?: string, keyword?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<Array<IdentityContact>> {
        return this.listContactsWithHttpInfo(orgId, contactIds, emailDomain, keyword, limit, offset, _options).pipe(map((apiResponse: HttpInfo<Array<IdentityContact>>) => apiResponse.data));
    }

    /**
     * Query contacts with filtering, sorting, and pagination using the CRUD query language. Use it to rank or narrow contacts by a stored value, such as the top 10 AWS sales reps by open pipeline. Filtering and sorting are applied across the whole result set before pagination, so page 1 holds the global top N. Filters go in q, with qs=json selecting a tree of {\"operator\",\"field\",\"value\"} nodes combined by and/or; operators include =, !=, >, >=, <, <=, between, in, like, ilike, contains, exists and is_null. Sorts go in s, with ss=json selecting [{\"field\":\"...\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}]. Set type=numeric when ordering by a number, so 1000000 orders above 72000, and nullsLast=true so contacts with no value for that field collect at the end in both directions. Set type=numeric only on a field that holds numbers: a numeric sort over text values is rejected with an invalid-input-syntax error, so order text fields with the default type=text. Cloud partner reps carry co-sell metrics under info.cosellPartnerMetrics: accountCount, inboundReferralCount, outboundReferralCount, closedWonCount, closedLostCount, successRate (win rate from 0 to 100), lastActiveTime, managedDomains, industries, plus pipeline and closedWonAmount. Those last two are objects keyed by currency, so address one currency per query, as in info.cosellPartnerMetrics.pipeline.USD; a contact whose pipeline is held in another currency will not match. A cloud partner rep is identified by the tags array, which carries \"partner\" together with one of \"aws\", \"azure\" or \"gcp\". The console\'s Cloud Contacts view narrows further to reps holding a cloud-provider email address, so include that clause to reproduce the same set of rows it shows. Worked example for the top 10 AWS reps by open pipeline: qs=json, q={\"operator\":\"and\",\"args\":[{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"partner\"},{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"aws\"},{\"operator\":\"ilike\",\"field\":\"email_address\",\"value\":\"@amazon.\"}]}, ss=json, s=[{\"field\":\"info.cosellPartnerMetrics.pipeline.USD\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}], page_size=10. ListContacts looks contacts up by keyword, email domain, or explicit IDs and returns them without ordering; ordering and the metric fields described above are available on this operation.
     * query contacts
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [qs] Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * @param [q] Filter expression in the format specified by qs param. Numeric comparisons (&gt;, &gt;&#x3D;, &lt;, &lt;&#x3D;, between) on a numeric field are compared as numbers whether the value is sent as a JSON number or as a string.
     * @param [ss] Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;). Use \&#39;json\&#39; to set type&#x3D;numeric and nullsLast, which the \&#39;simple\&#39; style cannot express.
     * @param [s] Sort expression in the format specified by ss param. With ss&#x3D;json this is a list of objects carrying field, direction (ASC or DESC), type (numeric, timestamp or text) and nullsLast; see this operation\&#39;s description for a worked example.
     */
    public queryContactsWithHttpInfo(orgId: string, pageSize?: number, pageNumber?: number, qs?: string, q?: string, ss?: string, s?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseOrmIdentityContact>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.queryContacts(orgId, pageSize, pageNumber, qs, q, ss, s, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.queryContactsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Query contacts with filtering, sorting, and pagination using the CRUD query language. Use it to rank or narrow contacts by a stored value, such as the top 10 AWS sales reps by open pipeline. Filtering and sorting are applied across the whole result set before pagination, so page 1 holds the global top N. Filters go in q, with qs=json selecting a tree of {\"operator\",\"field\",\"value\"} nodes combined by and/or; operators include =, !=, >, >=, <, <=, between, in, like, ilike, contains, exists and is_null. Sorts go in s, with ss=json selecting [{\"field\":\"...\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}]. Set type=numeric when ordering by a number, so 1000000 orders above 72000, and nullsLast=true so contacts with no value for that field collect at the end in both directions. Set type=numeric only on a field that holds numbers: a numeric sort over text values is rejected with an invalid-input-syntax error, so order text fields with the default type=text. Cloud partner reps carry co-sell metrics under info.cosellPartnerMetrics: accountCount, inboundReferralCount, outboundReferralCount, closedWonCount, closedLostCount, successRate (win rate from 0 to 100), lastActiveTime, managedDomains, industries, plus pipeline and closedWonAmount. Those last two are objects keyed by currency, so address one currency per query, as in info.cosellPartnerMetrics.pipeline.USD; a contact whose pipeline is held in another currency will not match. A cloud partner rep is identified by the tags array, which carries \"partner\" together with one of \"aws\", \"azure\" or \"gcp\". The console\'s Cloud Contacts view narrows further to reps holding a cloud-provider email address, so include that clause to reproduce the same set of rows it shows. Worked example for the top 10 AWS reps by open pipeline: qs=json, q={\"operator\":\"and\",\"args\":[{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"partner\"},{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"aws\"},{\"operator\":\"ilike\",\"field\":\"email_address\",\"value\":\"@amazon.\"}]}, ss=json, s=[{\"field\":\"info.cosellPartnerMetrics.pipeline.USD\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}], page_size=10. ListContacts looks contacts up by keyword, email domain, or explicit IDs and returns them without ordering; ordering and the metric fields described above are available on this operation.
     * query contacts
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [qs] Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * @param [q] Filter expression in the format specified by qs param. Numeric comparisons (&gt;, &gt;&#x3D;, &lt;, &lt;&#x3D;, between) on a numeric field are compared as numbers whether the value is sent as a JSON number or as a string.
     * @param [ss] Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;). Use \&#39;json\&#39; to set type&#x3D;numeric and nullsLast, which the \&#39;simple\&#39; style cannot express.
     * @param [s] Sort expression in the format specified by ss param. With ss&#x3D;json this is a list of objects carrying field, direction (ASC or DESC), type (numeric, timestamp or text) and nullsLast; see this operation\&#39;s description for a worked example.
     */
    public queryContacts(orgId: string, pageSize?: number, pageNumber?: number, qs?: string, q?: string, ss?: string, s?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseOrmIdentityContact> {
        return this.queryContactsWithHttpInfo(orgId, pageSize, pageNumber, qs, q, ss, s, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseOrmIdentityContact>) => apiResponse.data));
    }

    /**
     * remove contact from buyer by the given organization, buyer id and contact id.
     * remove contact from buyer
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param contactId Contact ID
     */
    public removeContactFromBuyerWithHttpInfo(orgId: string, buyerId: string, contactId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.removeContactFromBuyer(orgId, buyerId, contactId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.removeContactFromBuyerWithHttpInfo(rsp)));
            }));
    }

    /**
     * remove contact from buyer by the given organization, buyer id and contact id.
     * remove contact from buyer
     * @param orgId Organization ID
     * @param buyerId Buyer ID
     * @param contactId Contact ID
     */
    public removeContactFromBuyer(orgId: string, buyerId: string, contactId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.removeContactFromBuyerWithHttpInfo(orgId, buyerId, contactId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * remove contact from offer by given organization, offer id and contact id.
     * remove contact from offer
     * @param orgId Organization ID
     * @param contactId Contact ID
     * @param offerId Offer ID
     */
    public removeContactFromOfferWithHttpInfo(orgId: string, contactId: string, offerId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.removeContactFromOffer(orgId, contactId, offerId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.removeContactFromOfferWithHttpInfo(rsp)));
            }));
    }

    /**
     * remove contact from offer by given organization, offer id and contact id.
     * remove contact from offer
     * @param orgId Organization ID
     * @param contactId Contact ID
     * @param offerId Offer ID
     */
    public removeContactFromOffer(orgId: string, contactId: string, offerId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.removeContactFromOfferWithHttpInfo(orgId, contactId, offerId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Update the contact for the given organization and contact ID. This endpoint supports partial updates. Only the fields provided in the request body will be updated. To clear a field, provide it with an empty value.
     * update contact
     * @param orgId Organization ID
     * @param contactId Contact ID
     * @param data Request Body
     */
    public updateContactWithHttpInfo(orgId: string, contactId: string, data: IdentityContact, _options?: ConfigurationOptions): Observable<HttpInfo<IdentityContact>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateContact(orgId, contactId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateContactWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the contact for the given organization and contact ID. This endpoint supports partial updates. Only the fields provided in the request body will be updated. To clear a field, provide it with an empty value.
     * update contact
     * @param orgId Organization ID
     * @param contactId Contact ID
     * @param data Request Body
     */
    public updateContact(orgId: string, contactId: string, data: IdentityContact, _options?: ConfigurationOptions): Observable<IdentityContact> {
        return this.updateContactWithHttpInfo(orgId, contactId, data, _options).pipe(map((apiResponse: HttpInfo<IdentityContact>) => apiResponse.data));
    }

    /**
     * Update the tags for a contact. Tags must be alphabetic strings, max 10 characters each, max 5 tags total.
     * update contact tags
     * @param orgId Organization ID
     * @param contactId Contact ID
     * @param data Request Body
     */
    public updateContactTagsWithHttpInfo(orgId: string, contactId: string, data: UpdateContactTagsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<Array<string>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateContactTags(orgId, contactId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateContactTagsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the tags for a contact. Tags must be alphabetic strings, max 10 characters each, max 5 tags total.
     * update contact tags
     * @param orgId Organization ID
     * @param contactId Contact ID
     * @param data Request Body
     */
    public updateContactTags(orgId: string, contactId: string, data: UpdateContactTagsRequest, _options?: ConfigurationOptions): Observable<Array<string>> {
        return this.updateContactTagsWithHttpInfo(orgId, contactId, data, _options).pipe(map((apiResponse: HttpInfo<Array<string>>) => apiResponse.data));
    }

}

import { CosellApiRequestFactory, CosellApiResponseProcessor} from "../apis/CosellApi";
export class ObservableCosellApi {
    private requestFactory: CosellApiRequestFactory;
    private responseProcessor: CosellApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: CosellApiRequestFactory,
        responseProcessor?: CosellApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new CosellApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new CosellApiResponseProcessor();
    }

    /**
     * Accept a PENDING AWS Partner Central lead invitation for this organization, which starts the outbound sync that records the acceptance with AWS. Returns the operation details for that run. The lead must still be PENDING: any other invitation status returns 400 naming the status it is in, since an accepted, rejected or expired invitation cannot be accepted again. Accepting does not qualify the lead or convert it into an opportunity, and sends nothing to the customer.
     * Accept a co-sell lead invitation
     * @param orgId Organization ID
     * @param leadId Co-sell Lead ID
     */
    public acceptLeadWithHttpInfo(orgId: string, leadId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionDetails>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.acceptLead(orgId, leadId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.acceptLeadWithHttpInfo(rsp)));
            }));
    }

    /**
     * Accept a PENDING AWS Partner Central lead invitation for this organization, which starts the outbound sync that records the acceptance with AWS. Returns the operation details for that run. The lead must still be PENDING: any other invitation status returns 400 naming the status it is in, since an accepted, rejected or expired invitation cannot be accepted again. Accepting does not qualify the lead or convert it into an opportunity, and sends nothing to the customer.
     * Accept a co-sell lead invitation
     * @param orgId Organization ID
     * @param leadId Co-sell Lead ID
     */
    public acceptLead(orgId: string, leadId: string, _options?: ConfigurationOptions): Observable<OperationExecutionDetails> {
        return this.acceptLeadWithHttpInfo(orgId, leadId, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionDetails>) => apiResponse.data));
    }

    /**
     * Send a collaboration invitation to another Microsoft partner on an existing Azure co-sell referral. This is part of Azure Partner Center\'s multi-partner co-sell flow and has no AWS / GCP equivalent.  Preconditions (handler will reject otherwise): the referral must already exist in Partner Center (has a non-empty `engagementId`), must be Outgoing (originated by your org), must not be Closed, and the invited partner must not be the owner or already invited.  Side effect: calls Microsoft Partner Center API. The invited partner will see the referral on their side and can accept / decline.  Use this when: user explicitly wants to invite another partner onto an Azure referral. Do NOT use for AWS or GCP referrals — those use different mechanisms.
     * Invite a partner to collaborate on an Azure referral (Azure only)
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     * @param data Invite partner collaboration request
     */
    public azureInvitePartnerCollaborationWithHttpInfo(orgId: string, referralId: string, data: InvitePartnerCollaborationRequest, _options?: ConfigurationOptions): Observable<HttpInfo<any>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.azureInvitePartnerCollaboration(orgId, referralId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.azureInvitePartnerCollaborationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Send a collaboration invitation to another Microsoft partner on an existing Azure co-sell referral. This is part of Azure Partner Center\'s multi-partner co-sell flow and has no AWS / GCP equivalent.  Preconditions (handler will reject otherwise): the referral must already exist in Partner Center (has a non-empty `engagementId`), must be Outgoing (originated by your org), must not be Closed, and the invited partner must not be the owner or already invited.  Side effect: calls Microsoft Partner Center API. The invited partner will see the referral on their side and can accept / decline.  Use this when: user explicitly wants to invite another partner onto an Azure referral. Do NOT use for AWS or GCP referrals — those use different mechanisms.
     * Invite a partner to collaborate on an Azure referral (Azure only)
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     * @param data Invite partner collaboration request
     */
    public azureInvitePartnerCollaboration(orgId: string, referralId: string, data: InvitePartnerCollaborationRequest, _options?: ConfigurationOptions): Observable<any> {
        return this.azureInvitePartnerCollaborationWithHttpInfo(orgId, referralId, data, _options).pipe(map((apiResponse: HttpInfo<any>) => apiResponse.data));
    }

    /**
     * Search Microsoft\'s own products (Azure, Microsoft 365, Dynamics and the rest of the first-party catalog) by name and return the matches, each with the product identifier, name, publisher and price-list id.  Use it to turn a product name a person used (\"Azure Kubernetes Service\") into the identifier an Azure co-sell referral needs. An Azure referral requires at least one entry under `details.requirements.solutions`, and the id in that entry comes from here — it is a Microsoft catalog identifier that cannot be guessed or composed. Search first, pick the match, then pass its id to CreateCosellReferral.  This searches Microsoft\'s first-party catalog. For a solution published by another company, use AzureThirdPartySolutionLookup. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing; an organization with no Azure connection cannot use it. Returns at most 50 matches, so search a distinctive part of the name.
     * Search Microsoft first-party products for an Azure co-sell
     * @param orgId Organization ID
     * @param searchTerm Search term for Microsoft solution lookup
     */
    public azureMicrosoftSolutionLookupWithHttpInfo(orgId: string, searchTerm: string, _options?: ConfigurationOptions): Observable<HttpInfo<MicrosoftSolutionLookupResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.azureMicrosoftSolutionLookup(orgId, searchTerm, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.azureMicrosoftSolutionLookupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Search Microsoft\'s own products (Azure, Microsoft 365, Dynamics and the rest of the first-party catalog) by name and return the matches, each with the product identifier, name, publisher and price-list id.  Use it to turn a product name a person used (\"Azure Kubernetes Service\") into the identifier an Azure co-sell referral needs. An Azure referral requires at least one entry under `details.requirements.solutions`, and the id in that entry comes from here — it is a Microsoft catalog identifier that cannot be guessed or composed. Search first, pick the match, then pass its id to CreateCosellReferral.  This searches Microsoft\'s first-party catalog. For a solution published by another company, use AzureThirdPartySolutionLookup. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing; an organization with no Azure connection cannot use it. Returns at most 50 matches, so search a distinctive part of the name.
     * Search Microsoft first-party products for an Azure co-sell
     * @param orgId Organization ID
     * @param searchTerm Search term for Microsoft solution lookup
     */
    public azureMicrosoftSolutionLookup(orgId: string, searchTerm: string, _options?: ConfigurationOptions): Observable<MicrosoftSolutionLookupResponse> {
        return this.azureMicrosoftSolutionLookupWithHttpInfo(orgId, searchTerm, _options).pipe(map((apiResponse: HttpInfo<MicrosoftSolutionLookupResponse>) => apiResponse.data));
    }

    /**
     * Search the solutions published by companies other than Microsoft in the Partner Center catalog, and return the matches with their identifiers and publisher names.  Use it the same way as AzureMicrosoftSolutionLookup — to turn a solution name into the identifier an Azure co-sell referral needs under `details.requirements.solutions` — when the solution belongs to an ISV. Search here, pick the match, then pass its id to CreateCosellReferral.  Search Microsoft\'s own products with AzureMicrosoftSolutionLookup; this covers everything published by someone else, including your own listings. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing.
     * Search third-party solutions for an Azure co-sell
     * @param orgId Organization ID
     * @param searchTerm Search term for third-party solution lookup
     */
    public azureThirdPartySolutionLookupWithHttpInfo(orgId: string, searchTerm: string, _options?: ConfigurationOptions): Observable<HttpInfo<ThirdPartySolutionLookupResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.azureThirdPartySolutionLookup(orgId, searchTerm, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.azureThirdPartySolutionLookupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Search the solutions published by companies other than Microsoft in the Partner Center catalog, and return the matches with their identifiers and publisher names.  Use it the same way as AzureMicrosoftSolutionLookup — to turn a solution name into the identifier an Azure co-sell referral needs under `details.requirements.solutions` — when the solution belongs to an ISV. Search here, pick the match, then pass its id to CreateCosellReferral.  Search Microsoft\'s own products with AzureMicrosoftSolutionLookup; this covers everything published by someone else, including your own listings. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing.
     * Search third-party solutions for an Azure co-sell
     * @param orgId Organization ID
     * @param searchTerm Search term for third-party solution lookup
     */
    public azureThirdPartySolutionLookup(orgId: string, searchTerm: string, _options?: ConfigurationOptions): Observable<ThirdPartySolutionLookupResponse> {
        return this.azureThirdPartySolutionLookupWithHttpInfo(orgId, searchTerm, _options).pipe(map((apiResponse: HttpInfo<ThirdPartySolutionLookupResponse>) => apiResponse.data));
    }

    /**
     * Create 2 to 30 co-sell referrals in one call, submitted to the partner one after another; send one batch at a time. Supports AWS / AZURE / GCP / ORACLE (CRM-driven bulk share). Each item in the batch is an `orm.CosellReferral` value following the same partner-specific nested required-field rules as CreateCosellReferral — see that operation\'s description for the exact `info.aceOpportunityV2` / `info.microsoftReferralSet` / `info.gcpOpportunityV2` / `info.oracleCceEngagement` paths. An ORACLE item Oracle would refuse is stored CREATE_FAILED with the reason and the others go on; while the organization requires a person to approve referrals, each ORACLE item is held as DRAFT. An ORACLE batch needs crmPartner SALESFORCE, HUBSPOT or DYNAMICS365, with each key that CRM\'s record ID; otherwise it answers 400. An ORACLE item whose CRM record already has an Oracle referral is skipped, since Oracle cannot remove an engagement; if that referral\'s create failed, that same referral is submitted again. A SUGER bulk deal-registration upload is the AI service operation BatchCreateSugerCosellReferrals; this operation answers 400 naming it.  IMPORTANT: a batch takes at most 30 referrals. Split a larger set into batches and send them one after another, each once the one before it has finished.  Only one bulk share per organization per cloud runs at a time, whichever CRM it comes from. While one is running, another for the same cloud answers 409 and nothing is created; send it again once the running one has finished.  Use this when: user wants to share 2 or more opportunities with a partner. For a single referral, use CreateCosellReferral.  For an AI agent (an org OAuth app calling through the Suger MCP): an ORACLE batch is refused, as a single Oracle create is; a person submits those. Every other item follows the agent rules in CreateCosellReferral\'s description — new referrals only. A batch for AWS, AZURE or GCP is refused outright while the organization requires a person to approve referrals, because the batch path cannot hold them as DRAFT; create those one at a time with CreateCosellReferral, one call after another and never in parallel, so each is held properly. An AWS item whose submitted text, after validation, carries something an agent may not send is recorded as CREATE_FAILED for a person; it is not refused with a 400.
     * Batch create co-sell referrals
     * @param orgId Organization ID
     * @param data Batch create request
     */
    public batchCreateCosellReferralsWithHttpInfo(orgId: string, data: SharedBatchCreateCosellReferralsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionDetails>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.batchCreateCosellReferrals(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.batchCreateCosellReferralsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create 2 to 30 co-sell referrals in one call, submitted to the partner one after another; send one batch at a time. Supports AWS / AZURE / GCP / ORACLE (CRM-driven bulk share). Each item in the batch is an `orm.CosellReferral` value following the same partner-specific nested required-field rules as CreateCosellReferral — see that operation\'s description for the exact `info.aceOpportunityV2` / `info.microsoftReferralSet` / `info.gcpOpportunityV2` / `info.oracleCceEngagement` paths. An ORACLE item Oracle would refuse is stored CREATE_FAILED with the reason and the others go on; while the organization requires a person to approve referrals, each ORACLE item is held as DRAFT. An ORACLE batch needs crmPartner SALESFORCE, HUBSPOT or DYNAMICS365, with each key that CRM\'s record ID; otherwise it answers 400. An ORACLE item whose CRM record already has an Oracle referral is skipped, since Oracle cannot remove an engagement; if that referral\'s create failed, that same referral is submitted again. A SUGER bulk deal-registration upload is the AI service operation BatchCreateSugerCosellReferrals; this operation answers 400 naming it.  IMPORTANT: a batch takes at most 30 referrals. Split a larger set into batches and send them one after another, each once the one before it has finished.  Only one bulk share per organization per cloud runs at a time, whichever CRM it comes from. While one is running, another for the same cloud answers 409 and nothing is created; send it again once the running one has finished.  Use this when: user wants to share 2 or more opportunities with a partner. For a single referral, use CreateCosellReferral.  For an AI agent (an org OAuth app calling through the Suger MCP): an ORACLE batch is refused, as a single Oracle create is; a person submits those. Every other item follows the agent rules in CreateCosellReferral\'s description — new referrals only. A batch for AWS, AZURE or GCP is refused outright while the organization requires a person to approve referrals, because the batch path cannot hold them as DRAFT; create those one at a time with CreateCosellReferral, one call after another and never in parallel, so each is held properly. An AWS item whose submitted text, after validation, carries something an agent may not send is recorded as CREATE_FAILED for a person; it is not refused with a 400.
     * Batch create co-sell referrals
     * @param orgId Organization ID
     * @param data Batch create request
     */
    public batchCreateCosellReferrals(orgId: string, data: SharedBatchCreateCosellReferralsRequest, _options?: ConfigurationOptions): Observable<OperationExecutionDetails> {
        return this.batchCreateCosellReferralsWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionDetails>) => apiResponse.data));
    }

    /**
     * Read one or more CRM records (for example Salesforce Opportunities) and return what each would look like as a co-sell referral for a chosen cloud partner, with the seller\'s CRM field values already mapped onto that partner\'s opportunity fields. Nothing is created or modified — not in Suger and not in the CRM.  Use this when a seller wants to share an opportunity with a cloud partner and it already exists in their CRM: read it here first, show the seller the mapped result, and then pass that content to CreateCosellReferral. Offer this path before asking a seller to type opportunity details by hand.  `crmPartner` is where the records come from (SALESFORCE, HUBSPOT, DYNAMICS365). `crmRecordIds` are that system\'s record IDs — Salesforce Opportunity IDs are 15 or 18 characters and begin with `006`. `partner` is the cloud partner the referral is destined for (AWS, AZURE, GCP, ORACLE); the same CRM record maps differently per partner, so pass the one the seller intends to share with. An ORACLE result is the engagement to create in `info.oracleCceEngagement`; its commercial line has no product until one is chosen from ListOracleSalesCatalogItems.  Keep the batch small (at most 20 records) to stay within CRM API limits.  To find out which required partner fields the mapped result is still missing, pass that result to ValidateReferral.  A SUGER preview (a co-sell shared with a partner company through Suger) is the AI service operation BatchPreviewSugerCosellReferrals; this operation answers 400 naming it.
     * Preview co-sell referrals mapped from CRM records
     * @param orgId Organization ID
     * @param data Batch preview request
     */
    public batchPreviewCosellReferralsWithHttpInfo(orgId: string, data: StructsBatchPreviewCosellReferralsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<Array<OrmCosellReferral>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.batchPreviewCosellReferrals(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.batchPreviewCosellReferralsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Read one or more CRM records (for example Salesforce Opportunities) and return what each would look like as a co-sell referral for a chosen cloud partner, with the seller\'s CRM field values already mapped onto that partner\'s opportunity fields. Nothing is created or modified — not in Suger and not in the CRM.  Use this when a seller wants to share an opportunity with a cloud partner and it already exists in their CRM: read it here first, show the seller the mapped result, and then pass that content to CreateCosellReferral. Offer this path before asking a seller to type opportunity details by hand.  `crmPartner` is where the records come from (SALESFORCE, HUBSPOT, DYNAMICS365). `crmRecordIds` are that system\'s record IDs — Salesforce Opportunity IDs are 15 or 18 characters and begin with `006`. `partner` is the cloud partner the referral is destined for (AWS, AZURE, GCP, ORACLE); the same CRM record maps differently per partner, so pass the one the seller intends to share with. An ORACLE result is the engagement to create in `info.oracleCceEngagement`; its commercial line has no product until one is chosen from ListOracleSalesCatalogItems.  Keep the batch small (at most 20 records) to stay within CRM API limits.  To find out which required partner fields the mapped result is still missing, pass that result to ValidateReferral.  A SUGER preview (a co-sell shared with a partner company through Suger) is the AI service operation BatchPreviewSugerCosellReferrals; this operation answers 400 naming it.
     * Preview co-sell referrals mapped from CRM records
     * @param orgId Organization ID
     * @param data Batch preview request
     */
    public batchPreviewCosellReferrals(orgId: string, data: StructsBatchPreviewCosellReferralsRequest, _options?: ConfigurationOptions): Observable<Array<OrmCosellReferral>> {
        return this.batchPreviewCosellReferralsWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<Array<OrmCosellReferral>>) => apiResponse.data));
    }

    /**
     * Share ONE opportunity with AWS / AZURE / GCP; for several, use BatchCreateCosellReferrals, never parallel calls. Creates a new outbound co-sell referral to share a sales opportunity with a cloud partner, and can also resubmit a previously failed referral.  Request body is `orm.CosellReferral` with `partner` set and the partner-specific opportunity nested under `info` (NOT flat top-level fields). Required nested paths by partner: - AWS (`info.aceOpportunityV2`, field names as GetCosellReferral returns them, e.g. `Customer.Account.CompanyName`): `Customer.Account.CompanyName`, `.Industry` (ACE industry list), `.WebsiteUrl` (unless `NationalSecurity` is Yes), `.Address.CountryCode`, `.Address.PostalCode` in that country\'s format, `.Address.StateOrRegion` for the US; `PrimaryNeedsFromAws` (at least one); `Project.CustomerBusinessProblem` (at least 20 characters); `RelatedEntityIdentifiers.Solutions` (at least one ACE solution id); `LifeCycle.TargetCloseDate` (YYYY-MM-DD, no more than 30 days in the past). Send `Project.Title` too: it names the opportunity in ACE and is what the duplicate check in ValidateReferral matches on. - AZURE (`info.createMicrosoftReferralRequest` -- not the `info.microsoftReferralSet` that GetCosellReferral returns): `name` (Deal Name); at least one `team[]` entry with `email`/`firstName`/`lastName`; `details.closingDateTime` (today or later); `details.dealValue` above 0; `details.requirements.solutions` (at least one, see below); and `details.requirements.additionalRequirements.attributes` holding a `SolutionArea` with its matching `Conversation`, plus `CustomerMarketplaceIntent` (set to HaveNotDecided when omitted). Country, currency and phone default to US / USD when omitted. - AZURE co-sell vs partner-led: `invitations[]` decides it. An entry with `organizationId` `msft` and an `assistanceRequestCode` other than NoHelpRequired (WorkloadSpecificValueProposition, CustomerTechnicalArchitecture, ProofOfConceptOrDemo, QuotesOrLicensing, PostSalesCustomerSuccess, GeneralOrOther) makes it a co-sell: the referral is type Shared with deal type IPCosell (or ServicesCosell when sent, which also needs a `PartnerRole` attribute), and `customerProfile.team` must hold a customer contact whose email domain differs from your team\'s. With no such invitation it is partner-led: type Independent, deal type Private. Microsoft\'s copy of a co-sell is created after yours, on the same engagement. - GCP:   `info.gcpOpportunityV2.customerInfo.customerDetails.organizationName`, `.domain`, `.address.regionCode`, `.industry`, `.employeeCount`, and `info.gcpOpportunityV2.customerInfo.contact.{givenName,familyName,email}`.  Call ValidateReferral first to surface missing fields.  AZURE requires at least one entry under `details.requirements.solutions`, and its `id` is a Microsoft Partner Center catalog identifier — resolve it with AzureMicrosoftSolutionLookup (Microsoft\'s own products) or AzureThirdPartySolutionLookup (published by anyone else) and pass the id you get back. It cannot be guessed from the product name.  `id` is optional and is chosen by you: any string of at most 36 characters, unique in your organization; a UUID is generated when it is omitted. Always send one, so a retry can be matched to the first attempt. For AWS, AZURE and GCP, an `id` that names a referral of another partner (another cloud, an Oracle CCE or a SUGER referral) is refused with 409 and that referral is left unchanged; leave the `id` out, or choose a new one, to create the referral.  Retrying: the partner submission runs after this call returns, so a 500 never means the partner already has the opportunity -- but calling create again with the same `id` overwrites the stored referral and submits it to the partner again; AWS may reject the repeat as a \"Duplicate Record\", leaving the referral CREATE_FAILED. Before retrying, call GetCosellReferral with your `id`: if it is not found, retry with the same body; if it is PENDING_CREATE, wait and poll, since the submission is in progress -- unless the 500 said the create workflow failed to start, in which case retry with the same body; if it is CREATE_FAILED, resubmit as described below; any other status means the create succeeded, so do not call create again.  Submission is automatic: the create workflow fires immediately and submits to the partner — DO NOT call SyncSingleReferral afterwards for the initial submit. Resulting status is PENDING_CREATE on success, or CREATE_FAILED if the partner API rejects. To resubmit a CREATE_FAILED referral, fetch it with GetCosellReferral and re-call this endpoint with that same body (same `id`, with any fields fixed; for AZURE send the corrected `info.createMicrosoftReferralRequest`, and only when `info.microsoftReferralSet.self.id` is still empty -- a non-empty one means Partner Center already holds the referral) — do NOT use UpdateCosellReferral for this: resubmitting runs different validation than an edit, and for AWS the update is rejected outright.  Exception: if the org has the referral approval process enabled AND the referral\'s `approvalInfo.status` is not \"Approved\" (and this is a brand-new referral, not a resubmit), the referral is saved as DRAFT and the workflow does NOT fire. The user must approve via the Suger Console before the workflow runs.  Note that PATCH UpdateCosellReferral accepts business-field edits but the unified `status` is recomputed server-side from partner-specific fields (e.g. AWS uses `info.aceOpportunityV2.lifeCycle`), so passing a top-level `status` is not how you change state.  `partner` selects the cloud provider the opportunity is shared with: AWS, AZURE, GCP or ORACLE. Sharing with another company you partner with through Suger (partner SUGER) is the AI service operation CreateSugerCosellReferral; this operation answers 400 naming it.  Partner ORACLE creates an engagement in Oracle CCE from `info.oracleCceEngagement`: `engagementName`, `estimatedCloseDate` (YYYY-MM-DD), `customer` (`name`, `address.addressLine1`, `address.city`, `address.countryCode`), `commercialLines` (`productId` and attribute codes from ListOracleSalesCatalogItems, `estimatedAmount.value` as a decimal string, `estimatedAmount.currencyCode`) and `contacts` (partner sales reps, exactly one of them primary, and at least one customer contact). A missing or malformed field is answered 400 naming it. The response\'s `referralId` is the referral, PENDING_CREATE until Oracle confirms it (IN_REVIEW, with `externalId`) or refuses it (CREATE_FAILED, with Oracle\'s message in `errorMessages`). Send a CREATE_FAILED referral again with its `id` once fixed. A referral that already has an Oracle engagement, or whose create is still in progress, is answered 409. AI agents cannot create ORACLE referrals.  Use this when: user wants to share a sales opportunity with a cloud provider (AWS, AZURE, GCP, ORACLE).  Several referrals: AWS accepts about one write per second per partner account, and creates sent in parallel compete for it, so some time out and are left in PENDING_CREATE with no AWS opportunity. Send several referrals with BatchCreateCosellReferrals (up to 30 per call), which submits them one after another, and send one batch at a time: wait until a batch\'s referrals have left PENDING_CREATE before sending the next. Through the Suger MCP, an AWS create is answered 429, and nothing is saved, while 5 of the organization\'s AWS creates are still in progress. A create is in progress until it leaves PENDING_CREATE or is 10 minutes old, so creates are accepted again once fewer than 5 are, and the ones counted stop counting within 10 minutes. ListCosellReferrals with `q=(and (= partner \"AWS\") (= status \"PENDING_CREATE\"))` lists the AWS referrals in PENDING_CREATE.  For an AI agent (an org OAuth app calling through the Suger MCP) this operation creates only, and the paragraphs above on retrying and on resubmitting a CREATE_FAILED referral do not apply to you. Sending the `id` of a referral that already exists is refused, and so is sending a partner\'s own opportunity id (`info.aceOpportunityV2.id`, `info.gcpOpportunityV2.name`) that the organization already holds — both of those change an existing referral, and the refusal names how: with UpdateCosellReferral where you may change that referral, otherwise by a person in the Suger Console (who also resubmits a CREATE_FAILED referral). `approvalInfo`, `externalId`, `status`, `forceCreate` and the partner\'s opportunity id are ignored on your creates, so a create always creates, and so are `metaInfo.awsInvitePartnerRequests` and every `info.createMicrosoftReferralRequest.invitations` entry other than Microsoft\'s (`msft`): inviting a partner company onto the opportunity is left to a person. For AWS, text an agent may not send is refused both as you send it and as it is submitted, after Suger\'s validation, which may shorten fields or write a missing or too-short `project.customerBusinessProblem`: send that field complete. It is held as DRAFT whenever the organization requires a person to approve referrals.
     * Create one co-sell referral (outbound)
     * @param orgId Organization ID
     * @param data Cosell referral to create
     * @param [forceCreate] Force creation in DB regardless of cloud partner submission result
     */
    public createCosellReferralWithHttpInfo(orgId: string, data: OrmCosellReferral, forceCreate?: boolean, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionDetails>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createCosellReferral(orgId, data, forceCreate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createCosellReferralWithHttpInfo(rsp)));
            }));
    }

    /**
     * Share ONE opportunity with AWS / AZURE / GCP; for several, use BatchCreateCosellReferrals, never parallel calls. Creates a new outbound co-sell referral to share a sales opportunity with a cloud partner, and can also resubmit a previously failed referral.  Request body is `orm.CosellReferral` with `partner` set and the partner-specific opportunity nested under `info` (NOT flat top-level fields). Required nested paths by partner: - AWS (`info.aceOpportunityV2`, field names as GetCosellReferral returns them, e.g. `Customer.Account.CompanyName`): `Customer.Account.CompanyName`, `.Industry` (ACE industry list), `.WebsiteUrl` (unless `NationalSecurity` is Yes), `.Address.CountryCode`, `.Address.PostalCode` in that country\'s format, `.Address.StateOrRegion` for the US; `PrimaryNeedsFromAws` (at least one); `Project.CustomerBusinessProblem` (at least 20 characters); `RelatedEntityIdentifiers.Solutions` (at least one ACE solution id); `LifeCycle.TargetCloseDate` (YYYY-MM-DD, no more than 30 days in the past). Send `Project.Title` too: it names the opportunity in ACE and is what the duplicate check in ValidateReferral matches on. - AZURE (`info.createMicrosoftReferralRequest` -- not the `info.microsoftReferralSet` that GetCosellReferral returns): `name` (Deal Name); at least one `team[]` entry with `email`/`firstName`/`lastName`; `details.closingDateTime` (today or later); `details.dealValue` above 0; `details.requirements.solutions` (at least one, see below); and `details.requirements.additionalRequirements.attributes` holding a `SolutionArea` with its matching `Conversation`, plus `CustomerMarketplaceIntent` (set to HaveNotDecided when omitted). Country, currency and phone default to US / USD when omitted. - AZURE co-sell vs partner-led: `invitations[]` decides it. An entry with `organizationId` `msft` and an `assistanceRequestCode` other than NoHelpRequired (WorkloadSpecificValueProposition, CustomerTechnicalArchitecture, ProofOfConceptOrDemo, QuotesOrLicensing, PostSalesCustomerSuccess, GeneralOrOther) makes it a co-sell: the referral is type Shared with deal type IPCosell (or ServicesCosell when sent, which also needs a `PartnerRole` attribute), and `customerProfile.team` must hold a customer contact whose email domain differs from your team\'s. With no such invitation it is partner-led: type Independent, deal type Private. Microsoft\'s copy of a co-sell is created after yours, on the same engagement. - GCP:   `info.gcpOpportunityV2.customerInfo.customerDetails.organizationName`, `.domain`, `.address.regionCode`, `.industry`, `.employeeCount`, and `info.gcpOpportunityV2.customerInfo.contact.{givenName,familyName,email}`.  Call ValidateReferral first to surface missing fields.  AZURE requires at least one entry under `details.requirements.solutions`, and its `id` is a Microsoft Partner Center catalog identifier — resolve it with AzureMicrosoftSolutionLookup (Microsoft\'s own products) or AzureThirdPartySolutionLookup (published by anyone else) and pass the id you get back. It cannot be guessed from the product name.  `id` is optional and is chosen by you: any string of at most 36 characters, unique in your organization; a UUID is generated when it is omitted. Always send one, so a retry can be matched to the first attempt. For AWS, AZURE and GCP, an `id` that names a referral of another partner (another cloud, an Oracle CCE or a SUGER referral) is refused with 409 and that referral is left unchanged; leave the `id` out, or choose a new one, to create the referral.  Retrying: the partner submission runs after this call returns, so a 500 never means the partner already has the opportunity -- but calling create again with the same `id` overwrites the stored referral and submits it to the partner again; AWS may reject the repeat as a \"Duplicate Record\", leaving the referral CREATE_FAILED. Before retrying, call GetCosellReferral with your `id`: if it is not found, retry with the same body; if it is PENDING_CREATE, wait and poll, since the submission is in progress -- unless the 500 said the create workflow failed to start, in which case retry with the same body; if it is CREATE_FAILED, resubmit as described below; any other status means the create succeeded, so do not call create again.  Submission is automatic: the create workflow fires immediately and submits to the partner — DO NOT call SyncSingleReferral afterwards for the initial submit. Resulting status is PENDING_CREATE on success, or CREATE_FAILED if the partner API rejects. To resubmit a CREATE_FAILED referral, fetch it with GetCosellReferral and re-call this endpoint with that same body (same `id`, with any fields fixed; for AZURE send the corrected `info.createMicrosoftReferralRequest`, and only when `info.microsoftReferralSet.self.id` is still empty -- a non-empty one means Partner Center already holds the referral) — do NOT use UpdateCosellReferral for this: resubmitting runs different validation than an edit, and for AWS the update is rejected outright.  Exception: if the org has the referral approval process enabled AND the referral\'s `approvalInfo.status` is not \"Approved\" (and this is a brand-new referral, not a resubmit), the referral is saved as DRAFT and the workflow does NOT fire. The user must approve via the Suger Console before the workflow runs.  Note that PATCH UpdateCosellReferral accepts business-field edits but the unified `status` is recomputed server-side from partner-specific fields (e.g. AWS uses `info.aceOpportunityV2.lifeCycle`), so passing a top-level `status` is not how you change state.  `partner` selects the cloud provider the opportunity is shared with: AWS, AZURE, GCP or ORACLE. Sharing with another company you partner with through Suger (partner SUGER) is the AI service operation CreateSugerCosellReferral; this operation answers 400 naming it.  Partner ORACLE creates an engagement in Oracle CCE from `info.oracleCceEngagement`: `engagementName`, `estimatedCloseDate` (YYYY-MM-DD), `customer` (`name`, `address.addressLine1`, `address.city`, `address.countryCode`), `commercialLines` (`productId` and attribute codes from ListOracleSalesCatalogItems, `estimatedAmount.value` as a decimal string, `estimatedAmount.currencyCode`) and `contacts` (partner sales reps, exactly one of them primary, and at least one customer contact). A missing or malformed field is answered 400 naming it. The response\'s `referralId` is the referral, PENDING_CREATE until Oracle confirms it (IN_REVIEW, with `externalId`) or refuses it (CREATE_FAILED, with Oracle\'s message in `errorMessages`). Send a CREATE_FAILED referral again with its `id` once fixed. A referral that already has an Oracle engagement, or whose create is still in progress, is answered 409. AI agents cannot create ORACLE referrals.  Use this when: user wants to share a sales opportunity with a cloud provider (AWS, AZURE, GCP, ORACLE).  Several referrals: AWS accepts about one write per second per partner account, and creates sent in parallel compete for it, so some time out and are left in PENDING_CREATE with no AWS opportunity. Send several referrals with BatchCreateCosellReferrals (up to 30 per call), which submits them one after another, and send one batch at a time: wait until a batch\'s referrals have left PENDING_CREATE before sending the next. Through the Suger MCP, an AWS create is answered 429, and nothing is saved, while 5 of the organization\'s AWS creates are still in progress. A create is in progress until it leaves PENDING_CREATE or is 10 minutes old, so creates are accepted again once fewer than 5 are, and the ones counted stop counting within 10 minutes. ListCosellReferrals with `q=(and (= partner \"AWS\") (= status \"PENDING_CREATE\"))` lists the AWS referrals in PENDING_CREATE.  For an AI agent (an org OAuth app calling through the Suger MCP) this operation creates only, and the paragraphs above on retrying and on resubmitting a CREATE_FAILED referral do not apply to you. Sending the `id` of a referral that already exists is refused, and so is sending a partner\'s own opportunity id (`info.aceOpportunityV2.id`, `info.gcpOpportunityV2.name`) that the organization already holds — both of those change an existing referral, and the refusal names how: with UpdateCosellReferral where you may change that referral, otherwise by a person in the Suger Console (who also resubmits a CREATE_FAILED referral). `approvalInfo`, `externalId`, `status`, `forceCreate` and the partner\'s opportunity id are ignored on your creates, so a create always creates, and so are `metaInfo.awsInvitePartnerRequests` and every `info.createMicrosoftReferralRequest.invitations` entry other than Microsoft\'s (`msft`): inviting a partner company onto the opportunity is left to a person. For AWS, text an agent may not send is refused both as you send it and as it is submitted, after Suger\'s validation, which may shorten fields or write a missing or too-short `project.customerBusinessProblem`: send that field complete. It is held as DRAFT whenever the organization requires a person to approve referrals.
     * Create one co-sell referral (outbound)
     * @param orgId Organization ID
     * @param data Cosell referral to create
     * @param [forceCreate] Force creation in DB regardless of cloud partner submission result
     */
    public createCosellReferral(orgId: string, data: OrmCosellReferral, forceCreate?: boolean, _options?: ConfigurationOptions): Observable<OperationExecutionDetails> {
        return this.createCosellReferralWithHttpInfo(orgId, data, forceCreate, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionDetails>) => apiResponse.data));
    }

    /**
     * Retrieve co-sell analytics for the organization. The response shape depends on the `page` query param: - (page omitted): legacy 12-month overview (Overview + CntMonthly only; a different schema from the page-specific responses below) - performance: aggregate KPIs over the period (pipeline, win rate, etc.) — pass `page=performance` explicitly - actions: outstanding referrals needing user action - logs: time-ordered execution log (returns ListOperationsResponse, not CosellDashboardData)  Time window controlled by `period` (7d, 30d default, quarter, year, or `custom_<YYYY-MM-DD>_<YYYY-MM-DD>` for an explicit range). On the logs page, further narrow with `partner` (AWS / AZURE / GCP), `action`, `status` (Temporal workflow status: Running/Completed/Failed/Canceled/Terminated/ContinuedAsNew/TimedOut — NOT the Suger referral status enum), and `search` (free text or UUID).  Use this when: user asks for co-sell KPIs, pipeline summary, or recent activity.
     * Get co-sell dashboard / insights
     * @param orgId Organization ID
     * @param [contactId] Optional contact ID to filter referrals (legacy mode)
     * @param [page] Dashboard page: performance (default), actions, logs
     * @param [period] Time period: 7d, 30d (default), quarter, year
     * @param [nocache] Bypass cache and force fresh data
     * @param [action] Filter by cosell action type (logs page only, e.g. AutoCreate)
     * @param [partner] Filter by cloud partner (logs page only, e.g. AWS)
     * @param [status] Filter by Temporal execution status (logs page only). One of: Running, Completed, Failed, Canceled, Terminated, ContinuedAsNew, TimedOut.
     * @param [search] Search referrals by name, external ID, or UUID (logs page only)
     * @param [offsetToken] Pagination cursor for the logs page; echo the token from the previous response to fetch the next page
     * @param [pageSize] Page size (logs page only). 1–100, default 50.
     */
    public getCosellDashboardWithHttpInfo(orgId: string, contactId?: string, page?: string, period?: string, nocache?: boolean, action?: string, partner?: string, status?: string, search?: string, offsetToken?: string, pageSize?: number, _options?: ConfigurationOptions): Observable<HttpInfo<CosellDashboardData>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getCosellDashboard(orgId, contactId, page, period, nocache, action, partner, status, search, offsetToken, pageSize, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getCosellDashboardWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieve co-sell analytics for the organization. The response shape depends on the `page` query param: - (page omitted): legacy 12-month overview (Overview + CntMonthly only; a different schema from the page-specific responses below) - performance: aggregate KPIs over the period (pipeline, win rate, etc.) — pass `page=performance` explicitly - actions: outstanding referrals needing user action - logs: time-ordered execution log (returns ListOperationsResponse, not CosellDashboardData)  Time window controlled by `period` (7d, 30d default, quarter, year, or `custom_<YYYY-MM-DD>_<YYYY-MM-DD>` for an explicit range). On the logs page, further narrow with `partner` (AWS / AZURE / GCP), `action`, `status` (Temporal workflow status: Running/Completed/Failed/Canceled/Terminated/ContinuedAsNew/TimedOut — NOT the Suger referral status enum), and `search` (free text or UUID).  Use this when: user asks for co-sell KPIs, pipeline summary, or recent activity.
     * Get co-sell dashboard / insights
     * @param orgId Organization ID
     * @param [contactId] Optional contact ID to filter referrals (legacy mode)
     * @param [page] Dashboard page: performance (default), actions, logs
     * @param [period] Time period: 7d, 30d (default), quarter, year
     * @param [nocache] Bypass cache and force fresh data
     * @param [action] Filter by cosell action type (logs page only, e.g. AutoCreate)
     * @param [partner] Filter by cloud partner (logs page only, e.g. AWS)
     * @param [status] Filter by Temporal execution status (logs page only). One of: Running, Completed, Failed, Canceled, Terminated, ContinuedAsNew, TimedOut.
     * @param [search] Search referrals by name, external ID, or UUID (logs page only)
     * @param [offsetToken] Pagination cursor for the logs page; echo the token from the previous response to fetch the next page
     * @param [pageSize] Page size (logs page only). 1–100, default 50.
     */
    public getCosellDashboard(orgId: string, contactId?: string, page?: string, period?: string, nocache?: boolean, action?: string, partner?: string, status?: string, search?: string, offsetToken?: string, pageSize?: number, _options?: ConfigurationOptions): Observable<CosellDashboardData> {
        return this.getCosellDashboardWithHttpInfo(orgId, contactId, page, period, nocache, action, partner, status, search, offsetToken, pageSize, _options).pipe(map((apiResponse: HttpInfo<CosellDashboardData>) => apiResponse.data));
    }

    /**
     * Fetch full details of a single co-sell referral, including partner-specific fields, current Suger unified status, stage, sync history, and linked CRM record.  Cloud co-sell referrals (AWS / AZURE / GCP) only: a SUGER referral answers 400 naming the AI service operation GetSugerCosellReferral, which serves it.  An AWS referral also carries its AWS ACE scores: the engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend`. They are absent until AWS has scored the opportunity.  Use this when: user wants to inspect one specific referral (after listing or by ID).
     * Get a co-sell referral by ID
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     */
    public getCosellReferralWithHttpInfo(orgId: string, referralId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OrmCosellReferral>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getCosellReferral(orgId, referralId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getCosellReferralWithHttpInfo(rsp)));
            }));
    }

    /**
     * Fetch full details of a single co-sell referral, including partner-specific fields, current Suger unified status, stage, sync history, and linked CRM record.  Cloud co-sell referrals (AWS / AZURE / GCP) only: a SUGER referral answers 400 naming the AI service operation GetSugerCosellReferral, which serves it.  An AWS referral also carries its AWS ACE scores: the engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend`. They are absent until AWS has scored the opportunity.  Use this when: user wants to inspect one specific referral (after listing or by ID).
     * Get a co-sell referral by ID
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     */
    public getCosellReferral(orgId: string, referralId: string, _options?: ConfigurationOptions): Observable<OrmCosellReferral> {
        return this.getCosellReferralWithHttpInfo(orgId, referralId, _options).pipe(map((apiResponse: HttpInfo<OrmCosellReferral>) => apiResponse.data));
    }

    /**
     * Fetch full details of a single co-sell lead, including the invitation and (once accepted) the full lead context: customer, interactions, AI readiness insights, qualification status, and any conversion links to the resulting opportunity/referral. The customer block carries the company name and the contact AWS supplied with the invitation — name, title, email and phone where present — alongside the project description and expected spend.
     * Get a co-sell lead by ID
     * @param orgId Organization ID
     * @param leadId Co-sell Lead ID
     */
    public getLeadWithHttpInfo(orgId: string, leadId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OrmCosellLead>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getLead(orgId, leadId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getLeadWithHttpInfo(rsp)));
            }));
    }

    /**
     * Fetch full details of a single co-sell lead, including the invitation and (once accepted) the full lead context: customer, interactions, AI readiness insights, qualification status, and any conversion links to the resulting opportunity/referral. The customer block carries the company name and the contact AWS supplied with the invitation — name, title, email and phone where present — alongside the project description and expected spend.
     * Get a co-sell lead by ID
     * @param orgId Organization ID
     * @param leadId Co-sell Lead ID
     */
    public getLead(orgId: string, leadId: string, _options?: ConfigurationOptions): Observable<OrmCosellLead> {
        return this.getLeadWithHttpInfo(orgId, leadId, _options).pipe(map((apiResponse: HttpInfo<OrmCosellLead>) => apiResponse.data));
    }

    /**
     * Look up partner-side contacts (AWS / AZURE / GCP partner reps) associated with a buyer company, identified by its primary email domain (e.g. \"example.com\"). Each contact comes back with a per-partner count of historical referrals, so the caller can identify counterparts by referral volume.  Use this when: user is drafting a co-sell referral and needs to pick which partner contact to assign, or wants to see \"who at AWS / Azure / GCP have we worked with for this company before\".  Here \"partner\" means the cloud provider, and the domain you pass is the CUSTOMER\'s. For the people at a company in your own partner program, use GetPrmPartnerContacts, which takes a partnership id. Standing Partner Development Managers are left out of these results, since they are not tied to a particular deal.
     * List known partner contacts for a buyer company
     * @param orgId Organization ID
     * @param companyDomain Domain of the buyer company to look up
     */
    public getPartnerContactsWithHttpInfo(orgId: string, companyDomain: string, _options?: ConfigurationOptions): Observable<HttpInfo<PartnerContactsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getPartnerContacts(orgId, companyDomain, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getPartnerContactsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Look up partner-side contacts (AWS / AZURE / GCP partner reps) associated with a buyer company, identified by its primary email domain (e.g. \"example.com\"). Each contact comes back with a per-partner count of historical referrals, so the caller can identify counterparts by referral volume.  Use this when: user is drafting a co-sell referral and needs to pick which partner contact to assign, or wants to see \"who at AWS / Azure / GCP have we worked with for this company before\".  Here \"partner\" means the cloud provider, and the domain you pass is the CUSTOMER\'s. For the people at a company in your own partner program, use GetPrmPartnerContacts, which takes a partnership id. Standing Partner Development Managers are left out of these results, since they are not tied to a particular deal.
     * List known partner contacts for a buyer company
     * @param orgId Organization ID
     * @param companyDomain Domain of the buyer company to look up
     */
    public getPartnerContacts(orgId: string, companyDomain: string, _options?: ConfigurationOptions): Observable<PartnerContactsResponse> {
        return this.getPartnerContactsWithHttpInfo(orgId, companyDomain, _options).pipe(map((apiResponse: HttpInfo<PartnerContactsResponse>) => apiResponse.data));
    }

    /**
     * Ask AWS Partner Central which funding programs this co-sell referral qualifies for. Returns the funding overview — the agent\'s own assessment, which states plainly when no funding matches and what to do next — together with the other funding cards this deal qualifies for, each with the triggerId to request it. Those are listed, not run: every card is a separate call to the AWS agent, so ask for one by passing triggerId. Amounts in the text are estimates and eligibility assessments, not approvals; requesting the money is a separate funding application. A triggerId must be the funding overview or one of availableCards. When AWS has not answered within about 25 seconds the result has pending true and no content: the answer is still being generated, so call again in about a minute — that call returns the answer, or the error if AWS failed. Requires the organization to have connected the AWS Partner Central agent integration, and the referral to be an AWS referral already synced to ACE.
     * Get a referral\'s AWS funding recommendation
     * @param orgId Organization ID
     * @param referralId Co-sell Referral ID
     * @param [triggerId] Funding card to run, from availableCards; defaults to the funding overview
     */
    public getReferralFundingRecommendationWithHttpInfo(orgId: string, referralId: string, triggerId?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ReferralFundingRecommendation>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getReferralFundingRecommendation(orgId, referralId, triggerId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getReferralFundingRecommendationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Ask AWS Partner Central which funding programs this co-sell referral qualifies for. Returns the funding overview — the agent\'s own assessment, which states plainly when no funding matches and what to do next — together with the other funding cards this deal qualifies for, each with the triggerId to request it. Those are listed, not run: every card is a separate call to the AWS agent, so ask for one by passing triggerId. Amounts in the text are estimates and eligibility assessments, not approvals; requesting the money is a separate funding application. A triggerId must be the funding overview or one of availableCards. When AWS has not answered within about 25 seconds the result has pending true and no content: the answer is still being generated, so call again in about a minute — that call returns the answer, or the error if AWS failed. Requires the organization to have connected the AWS Partner Central agent integration, and the referral to be an AWS referral already synced to ACE.
     * Get a referral\'s AWS funding recommendation
     * @param orgId Organization ID
     * @param referralId Co-sell Referral ID
     * @param [triggerId] Funding card to run, from availableCards; defaults to the funding overview
     */
    public getReferralFundingRecommendation(orgId: string, referralId: string, triggerId?: string, _options?: ConfigurationOptions): Observable<ReferralFundingRecommendation> {
        return this.getReferralFundingRecommendationWithHttpInfo(orgId, referralId, triggerId, _options).pipe(map((apiResponse: HttpInfo<ReferralFundingRecommendation>) => apiResponse.data));
    }

    /**
     * List co-sell referrals under the organization with pagination, filters, and sort.  Covers both inbound (received from a partner) and outbound (shared by us). Use the `q` filter expression to scope by `partner` (AWS / AZURE / GCP), `status`, `stage`, time range, etc.  Lists cloud co-sell referrals (AWS / AZURE / GCP) only. Referrals shared with a partner company through Suger (partner SUGER) are not returned here: the AI service operation ListAllCosellReferrals lists every partner\'s referrals, SUGER included.  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED. (DELETED rows are filtered out server-side.)  Filter example (qs=lisp, the default): `q=(and (= partner \"AWS\") (= status \"IN_REVIEW\"))`.  The equality operator is `=`, not `eq`; an unsupported operator is rejected with 400 \"invalid operator\". Others: `!=`, `>`, `>=`, `<`, `<=`, `in`, `not_in`, `like`, `ilike`, `is_null`, `is_not_null`, `between`, `contains`, `starts_with`, `ends_with`, combined with `and` / `or` / `not`. An unrecognised field name is rejected with \"field <name> not found\". `in` and `not_in` take the values as separate arguments with no brackets: `(in status \"ACTIVE\" \"IN_REVIEW\" \"ACTION_REQUIRED\")`. A bracketed list such as `(in status [\"ACTIVE\" \"IN_REVIEW\"])` is read as `[ACTIVE`, `IN_REVIEW` and `]`, so the first value silently never matches.  JSON paths: `info.<path>` and `metaInfo.<path>` filter inside those documents; a path the schema does not have is rejected with 400. The Co-sell Agent\'s state is `metaInfo.partnerOps`: `(= metaInfo.partnerOps.statusCode \"UPDATE_PROPOSED\")`, `(in metaInfo.partnerOps.statusCode \"NEEDS_NEXT_STEP\" \"NEEDS_CONTACT\")`, a proposal waiting for a person `(is_not_null metaInfo.partnerOps.proposal)`, rejected since a date `(> metaInfo.partnerOps.lastRejection.at \"2026-09-22T00:00:00Z\")` (RFC 3339, UTC), never worked by the agent `(is_null metaInfo.partnerOps)`. Status codes: UPDATE_PROPOSED, UPDATED, REJECTED, NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS, NEEDS_OTHER, DUPLICATE_FOUND, BLOCKED_SENSITIVE, BLOCKED_PAYLOAD, UPDATE_FAILED, CREATE_FAILED.  Use `fields` to return only the columns and JSON paths you need, e.g. `fields=id,name,status,info.aceOpportunityV2.Insights.OpportunityQuality.Score,metaInfo.partnerOps`.  AWS ACE scores: AWS referrals synced from AWS Partner Central carry the AWS engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend` (Improving, Declining, No Change). Filter on them with `engagement_score` (repeat it for several values, e.g. `engagement_score=High&engagement_score=Medium`) and `quality_score_min` (inclusive). Both combine with `q` using AND. A referral AWS has not scored never matches a score filter. Azure and GCP referrals have no such scores.  Use this when: user wants to browse, search, or filter existing co-sell referrals, including by AWS engagement score or quality score.
     * List co-sell referrals (inbound + outbound)
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 100)
     * @param [pageNumber] Page number (default 1)
     * @param [qs] Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * @param [q] Filter expression in the format specified by qs param
     * @param [ss] Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;)
     * @param [s] Sort expression in the format specified by ss param
     * @param [fields] Comma-separated columns and JSON paths to return (default all), e.g. id,name,status,metaInfo.partnerOps
     * @param [engagementScore] Keep AWS referrals whose ACE engagement score is one of these values
     * @param [qualityScoreMin] Keep AWS referrals whose ACE opportunity quality score is at least this value (0-100)
     */
    public listCosellReferralsWithHttpInfo(orgId: string, pageSize?: number, pageNumber?: number, qs?: string, q?: string, ss?: string, s?: string, fields?: string, engagementScore?: Array<'High' | 'Medium' | 'Low'>, qualityScoreMin?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListCosellReferralsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listCosellReferrals(orgId, pageSize, pageNumber, qs, q, ss, s, fields, engagementScore, qualityScoreMin, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listCosellReferralsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List co-sell referrals under the organization with pagination, filters, and sort.  Covers both inbound (received from a partner) and outbound (shared by us). Use the `q` filter expression to scope by `partner` (AWS / AZURE / GCP), `status`, `stage`, time range, etc.  Lists cloud co-sell referrals (AWS / AZURE / GCP) only. Referrals shared with a partner company through Suger (partner SUGER) are not returned here: the AI service operation ListAllCosellReferrals lists every partner\'s referrals, SUGER included.  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED. (DELETED rows are filtered out server-side.)  Filter example (qs=lisp, the default): `q=(and (= partner \"AWS\") (= status \"IN_REVIEW\"))`.  The equality operator is `=`, not `eq`; an unsupported operator is rejected with 400 \"invalid operator\". Others: `!=`, `>`, `>=`, `<`, `<=`, `in`, `not_in`, `like`, `ilike`, `is_null`, `is_not_null`, `between`, `contains`, `starts_with`, `ends_with`, combined with `and` / `or` / `not`. An unrecognised field name is rejected with \"field <name> not found\". `in` and `not_in` take the values as separate arguments with no brackets: `(in status \"ACTIVE\" \"IN_REVIEW\" \"ACTION_REQUIRED\")`. A bracketed list such as `(in status [\"ACTIVE\" \"IN_REVIEW\"])` is read as `[ACTIVE`, `IN_REVIEW` and `]`, so the first value silently never matches.  JSON paths: `info.<path>` and `metaInfo.<path>` filter inside those documents; a path the schema does not have is rejected with 400. The Co-sell Agent\'s state is `metaInfo.partnerOps`: `(= metaInfo.partnerOps.statusCode \"UPDATE_PROPOSED\")`, `(in metaInfo.partnerOps.statusCode \"NEEDS_NEXT_STEP\" \"NEEDS_CONTACT\")`, a proposal waiting for a person `(is_not_null metaInfo.partnerOps.proposal)`, rejected since a date `(> metaInfo.partnerOps.lastRejection.at \"2026-09-22T00:00:00Z\")` (RFC 3339, UTC), never worked by the agent `(is_null metaInfo.partnerOps)`. Status codes: UPDATE_PROPOSED, UPDATED, REJECTED, NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS, NEEDS_OTHER, DUPLICATE_FOUND, BLOCKED_SENSITIVE, BLOCKED_PAYLOAD, UPDATE_FAILED, CREATE_FAILED.  Use `fields` to return only the columns and JSON paths you need, e.g. `fields=id,name,status,info.aceOpportunityV2.Insights.OpportunityQuality.Score,metaInfo.partnerOps`.  AWS ACE scores: AWS referrals synced from AWS Partner Central carry the AWS engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend` (Improving, Declining, No Change). Filter on them with `engagement_score` (repeat it for several values, e.g. `engagement_score=High&engagement_score=Medium`) and `quality_score_min` (inclusive). Both combine with `q` using AND. A referral AWS has not scored never matches a score filter. Azure and GCP referrals have no such scores.  Use this when: user wants to browse, search, or filter existing co-sell referrals, including by AWS engagement score or quality score.
     * List co-sell referrals (inbound + outbound)
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 100)
     * @param [pageNumber] Page number (default 1)
     * @param [qs] Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * @param [q] Filter expression in the format specified by qs param
     * @param [ss] Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;)
     * @param [s] Sort expression in the format specified by ss param
     * @param [fields] Comma-separated columns and JSON paths to return (default all), e.g. id,name,status,metaInfo.partnerOps
     * @param [engagementScore] Keep AWS referrals whose ACE engagement score is one of these values
     * @param [qualityScoreMin] Keep AWS referrals whose ACE opportunity quality score is at least this value (0-100)
     */
    public listCosellReferrals(orgId: string, pageSize?: number, pageNumber?: number, qs?: string, q?: string, ss?: string, s?: string, fields?: string, engagementScore?: Array<'High' | 'Medium' | 'Low'>, qualityScoreMin?: number, _options?: ConfigurationOptions): Observable<ListCosellReferralsResponse> {
        return this.listCosellReferralsWithHttpInfo(orgId, pageSize, pageNumber, qs, q, ss, s, fields, engagementScore, qualityScoreMin, _options).pipe(map((apiResponse: HttpInfo<ListCosellReferralsResponse>) => apiResponse.data));
    }

    /**
     * List AWS Partner Central co-sell leads for the organization. A lead is an early, inbound-only stage that precedes a co-sell opportunity (referral): AWS sends a lead as an engagement invitation that the partner accepts, qualifies, and can convert into an opportunity. Each lead carries the company name, invitation status, qualification status, the derived unified status, the expiration date, and the time it was received. invitationStatus=PENDING returns the invitations nobody has accepted yet. The two Console views (Lead Invitations vs Leads) are filters over this one list: filter by invitationStatus (PENDING / ACCEPTED / REJECTED / EXPIRED), by qualificationStatus (the free-text funnel value, e.g. Open / Research / Qualified / Disqualified), or by the derived unified status.
     * List co-sell leads
     * @param orgId Organization ID
     * @param [invitationStatus] Filter by invitation status: PENDING, ACCEPTED, REJECTED, EXPIRED
     * @param [qualificationStatus] Filter by qualification status (free text, e.g. Open, Research, Qualified, Disqualified)
     * @param [status] Filter by derived unified status
     * @param [salesforceOpportunityId] Filter by the linked Salesforce Opportunity id (used by the Salesforce app\&#39;s Opportunity-related lead panel)
     * @param [salesforceAccountId] Filter by Salesforce Account: matches either the Account a lead was enriched FROM or the Account it is linked TO through CRM linkage. Used by the widget\&#39;s Leads section on an Account or an Opportunity.
     * @param [hubspotCompanyId] Filter by the HubSpot Company a lead was enriched FROM. With hubspotDealId, matches either — the HubSpot deal card\&#39;s leads.
     * @param [hubspotDealId] Filter by the HubSpot Deal a lead is linked TO. With hubspotCompanyId, matches either.
     * @param [offset] Pagination offset (default 0)
     * @param [limit] Page size, 1-200 (default 50)
     */
    public listLeadsWithHttpInfo(orgId: string, invitationStatus?: string, qualificationStatus?: string, status?: string, salesforceOpportunityId?: string, salesforceAccountId?: string, hubspotCompanyId?: string, hubspotDealId?: string, offset?: number, limit?: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<OrmCosellLead>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listLeads(orgId, invitationStatus, qualificationStatus, status, salesforceOpportunityId, salesforceAccountId, hubspotCompanyId, hubspotDealId, offset, limit, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listLeadsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List AWS Partner Central co-sell leads for the organization. A lead is an early, inbound-only stage that precedes a co-sell opportunity (referral): AWS sends a lead as an engagement invitation that the partner accepts, qualifies, and can convert into an opportunity. Each lead carries the company name, invitation status, qualification status, the derived unified status, the expiration date, and the time it was received. invitationStatus=PENDING returns the invitations nobody has accepted yet. The two Console views (Lead Invitations vs Leads) are filters over this one list: filter by invitationStatus (PENDING / ACCEPTED / REJECTED / EXPIRED), by qualificationStatus (the free-text funnel value, e.g. Open / Research / Qualified / Disqualified), or by the derived unified status.
     * List co-sell leads
     * @param orgId Organization ID
     * @param [invitationStatus] Filter by invitation status: PENDING, ACCEPTED, REJECTED, EXPIRED
     * @param [qualificationStatus] Filter by qualification status (free text, e.g. Open, Research, Qualified, Disqualified)
     * @param [status] Filter by derived unified status
     * @param [salesforceOpportunityId] Filter by the linked Salesforce Opportunity id (used by the Salesforce app\&#39;s Opportunity-related lead panel)
     * @param [salesforceAccountId] Filter by Salesforce Account: matches either the Account a lead was enriched FROM or the Account it is linked TO through CRM linkage. Used by the widget\&#39;s Leads section on an Account or an Opportunity.
     * @param [hubspotCompanyId] Filter by the HubSpot Company a lead was enriched FROM. With hubspotDealId, matches either — the HubSpot deal card\&#39;s leads.
     * @param [hubspotDealId] Filter by the HubSpot Deal a lead is linked TO. With hubspotCompanyId, matches either.
     * @param [offset] Pagination offset (default 0)
     * @param [limit] Page size, 1-200 (default 50)
     */
    public listLeads(orgId: string, invitationStatus?: string, qualificationStatus?: string, status?: string, salesforceOpportunityId?: string, salesforceAccountId?: string, hubspotCompanyId?: string, hubspotDealId?: string, offset?: number, limit?: number, _options?: ConfigurationOptions): Observable<Array<OrmCosellLead>> {
        return this.listLeadsWithHttpInfo(orgId, invitationStatus, qualificationStatus, status, salesforceOpportunityId, salesforceAccountId, hubspotCompanyId, hubspotDealId, offset, limit, _options).pipe(map((apiResponse: HttpInfo<Array<OrmCosellLead>>) => apiResponse.data));
    }

    /**
     * Predict the AWS opportunity quality score (0-100) for a not-yet-submitted AWS co-sell opportunity draft. Runs a deterministic gate (placeholder/empty/product-pitch business problem) that caps the score at 0, then an LLM rubric that returns the predicted score, band, per-dimension breakdown, and prioritized fixes. Use it to show sellers how to improve a referral before submitting. It creates and modifies no referral and writes nothing to the CRM. It does invoke a language model and record AI usage for the organization, so run it when the seller asks how to improve a draft; it is not needed after every edit.  Scope: AWS only. There is no equivalent score for AZURE or GCP opportunities.  How this differs from ValidateReferral: ValidateReferral checks whether the required fields are present and well-formed, and reports same-titled open opportunities. This operation judges how good the narrative content is and returns per-dimension guidance on improving it. Run both before creating an AWS referral.
     * predict AWS opportunity quality score
     * @param orgId Organization ID
     * @param data AWS ACE opportunity draft to score
     */
    public predictReferralQualityScoreWithHttpInfo(orgId: string, data: StructsPredictQualityScoreRequest, _options?: ConfigurationOptions): Observable<HttpInfo<StructsPredictQualityScoreResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.predictReferralQualityScore(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.predictReferralQualityScoreWithHttpInfo(rsp)));
            }));
    }

    /**
     * Predict the AWS opportunity quality score (0-100) for a not-yet-submitted AWS co-sell opportunity draft. Runs a deterministic gate (placeholder/empty/product-pitch business problem) that caps the score at 0, then an LLM rubric that returns the predicted score, band, per-dimension breakdown, and prioritized fixes. Use it to show sellers how to improve a referral before submitting. It creates and modifies no referral and writes nothing to the CRM. It does invoke a language model and record AI usage for the organization, so run it when the seller asks how to improve a draft; it is not needed after every edit.  Scope: AWS only. There is no equivalent score for AZURE or GCP opportunities.  How this differs from ValidateReferral: ValidateReferral checks whether the required fields are present and well-formed, and reports same-titled open opportunities. This operation judges how good the narrative content is and returns per-dimension guidance on improving it. Run both before creating an AWS referral.
     * predict AWS opportunity quality score
     * @param orgId Organization ID
     * @param data AWS ACE opportunity draft to score
     */
    public predictReferralQualityScore(orgId: string, data: StructsPredictQualityScoreRequest, _options?: ConfigurationOptions): Observable<StructsPredictQualityScoreResponse> {
        return this.predictReferralQualityScoreWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<StructsPredictQualityScoreResponse>) => apiResponse.data));
    }

    /**
     * Stage a proposed change to an AWS co-sell referral, or record an outcome that needs a person, without changing the referral. The proposal is stored on the referral\'s metaInfo.partnerOps and shown to the seller on the referral page, where a person approves or rejects it. Use this in Review mode, or when an AWS rep is working the deal: send statusCode UPDATE_PROPOSED with the changed ACE opportunity fields in changes, shaped like the info.aceOpportunityV2 part of a merge=true UpdateCosellReferral body. When a fact needed for the change is missing, send NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS or NEEDS_OTHER with a reason and no changes; DUPLICATE_FOUND, BLOCKED_SENSITIVE and BLOCKED_PAYLOAD record those outcomes the same way. A new proposal replaces one already waiting.  A proposed change must meet the rules an AI agent update meets: the referral is ACTIVE, IN_REVIEW, ACTION_REQUIRED or UPDATE_FAILED and stays open, no field that has a value is blanked, and the new text carries no other cloud\'s name, email address, phone number, pricing or discount term. A refused proposal returns 400 and stores nothing.  A proposed change sent by one of the Co-sell Agent\'s own runs (one carrying runId) is one of its tries on the referral, and is also refused with 400 (a skip, not a failure) while an update applied to the referral waits on AWS\'s re-score -- until AWS changes the score or co-sell motion, or 48 hours after it was applied -- and after 3 tries with the same skill, until a person resets them. A proposal with no runId -- one a person asks for through chat or another MCP client -- is recorded but spends none of the agent\'s tries and is held to neither rule. A proposed change keeps only the fields whose value differs from the referral\'s (text compared ignoring case and spacing, lists in any order); when none is left nothing is stored and the call returns 200 with the unchanged state and a note starting \"no change\". A proposal whose predictedScore is lower than AWS\'s current score is not stored: the call returns 200 with the unchanged state and a note saying why. Every proposal and outcome is also recorded in the referral\'s metaInfo.partnerOpsRuns, which keeps the last 10.  To propose filing an AWS MPOPP funding application for the referral\'s deal, send kind fund-request with statusCode UPDATE_PROPOSED and the application in fundRequest.awsBenefitApplication, naming this referral\'s ACE opportunity in its AssociatedResources as an ARN (info.aceOpportunityV2.Arn; a bare id is refused), with the wallet\'s allocation ARN from ListFundingBenefits, and the alliance contact in PartnerContacts. Suger fills the deal\'s facts itself from the private offer the opportunity links, the opportunity and the wallet, replacing what the caller sent: the buyer AWS account, OfferId, ProductId, TotalContractValue, the credit (2% of the total contract value for new business, 1% for a renewal, as one code), Programs, FulfillmentTypes, Template, Program, ProjectType, CustomerConsidering, the customer\'s country and state, Name, ActivityName, BusinessDescription and fundRequest.summary; it is refused with 400 when the offer is not in Suger or names no buyer account. On a deal over $1M the credit is prefilled at 1%, creditConfirmationRequired is set, and the request never files itself: the approver confirms the amount. It waits in metaInfo.partnerOps.fundRequest, beside any referral change waiting in proposal, and replaces only an earlier fund request. Approving it files the application as the approver. It is refused with 400 when the opportunity already has a funding application in any status (drafts included), when the program is not MPOPP:Activate or MPOPP:Grow, or when the payload fails validation. It is also refused with 400 on fundRequest.awsBenefitApplication.BenefitApplicationDetails.OfferId, storing and filing nothing, unless the offer\'s AWS agreement, as Suger synced it, is active today: one that ended, was cancelled or is in another status says so and names the buyer\'s active renewal offer for the same product, or says there is no AWS renewal; one that has not started names its start date; for one of the Co-sell Agent\'s own runs, either refusal also sets metaInfo.partnerOps.retryAfterBySkill.mpopp-funding (to the start date, or a week on for an agreement that is over) and records a SKIPPED_NO_CHANGE run, spending no try. An offer Suger holds no agreement for is refused as well; the closed-deal, blank-field, never-share, 24-hour CRM-edit and re-score rules above apply only to referral changes, while the 3-tries-per-skill limit applies to both.
     * propose an AWS referral update for a person to approve
     * @param orgId Organization ID
     * @param referralId Referral ID
     * @param data The proposal or outcome
     */
    public proposeCosellReferralUpdateWithHttpInfo(orgId: string, referralId: string, data: ProposeCosellReferralUpdateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CosellAgentReferralState>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.proposeCosellReferralUpdate(orgId, referralId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.proposeCosellReferralUpdateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Stage a proposed change to an AWS co-sell referral, or record an outcome that needs a person, without changing the referral. The proposal is stored on the referral\'s metaInfo.partnerOps and shown to the seller on the referral page, where a person approves or rejects it. Use this in Review mode, or when an AWS rep is working the deal: send statusCode UPDATE_PROPOSED with the changed ACE opportunity fields in changes, shaped like the info.aceOpportunityV2 part of a merge=true UpdateCosellReferral body. When a fact needed for the change is missing, send NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS or NEEDS_OTHER with a reason and no changes; DUPLICATE_FOUND, BLOCKED_SENSITIVE and BLOCKED_PAYLOAD record those outcomes the same way. A new proposal replaces one already waiting.  A proposed change must meet the rules an AI agent update meets: the referral is ACTIVE, IN_REVIEW, ACTION_REQUIRED or UPDATE_FAILED and stays open, no field that has a value is blanked, and the new text carries no other cloud\'s name, email address, phone number, pricing or discount term. A refused proposal returns 400 and stores nothing.  A proposed change sent by one of the Co-sell Agent\'s own runs (one carrying runId) is one of its tries on the referral, and is also refused with 400 (a skip, not a failure) while an update applied to the referral waits on AWS\'s re-score -- until AWS changes the score or co-sell motion, or 48 hours after it was applied -- and after 3 tries with the same skill, until a person resets them. A proposal with no runId -- one a person asks for through chat or another MCP client -- is recorded but spends none of the agent\'s tries and is held to neither rule. A proposed change keeps only the fields whose value differs from the referral\'s (text compared ignoring case and spacing, lists in any order); when none is left nothing is stored and the call returns 200 with the unchanged state and a note starting \"no change\". A proposal whose predictedScore is lower than AWS\'s current score is not stored: the call returns 200 with the unchanged state and a note saying why. Every proposal and outcome is also recorded in the referral\'s metaInfo.partnerOpsRuns, which keeps the last 10.  To propose filing an AWS MPOPP funding application for the referral\'s deal, send kind fund-request with statusCode UPDATE_PROPOSED and the application in fundRequest.awsBenefitApplication, naming this referral\'s ACE opportunity in its AssociatedResources as an ARN (info.aceOpportunityV2.Arn; a bare id is refused), with the wallet\'s allocation ARN from ListFundingBenefits, and the alliance contact in PartnerContacts. Suger fills the deal\'s facts itself from the private offer the opportunity links, the opportunity and the wallet, replacing what the caller sent: the buyer AWS account, OfferId, ProductId, TotalContractValue, the credit (2% of the total contract value for new business, 1% for a renewal, as one code), Programs, FulfillmentTypes, Template, Program, ProjectType, CustomerConsidering, the customer\'s country and state, Name, ActivityName, BusinessDescription and fundRequest.summary; it is refused with 400 when the offer is not in Suger or names no buyer account. On a deal over $1M the credit is prefilled at 1%, creditConfirmationRequired is set, and the request never files itself: the approver confirms the amount. It waits in metaInfo.partnerOps.fundRequest, beside any referral change waiting in proposal, and replaces only an earlier fund request. Approving it files the application as the approver. It is refused with 400 when the opportunity already has a funding application in any status (drafts included), when the program is not MPOPP:Activate or MPOPP:Grow, or when the payload fails validation. It is also refused with 400 on fundRequest.awsBenefitApplication.BenefitApplicationDetails.OfferId, storing and filing nothing, unless the offer\'s AWS agreement, as Suger synced it, is active today: one that ended, was cancelled or is in another status says so and names the buyer\'s active renewal offer for the same product, or says there is no AWS renewal; one that has not started names its start date; for one of the Co-sell Agent\'s own runs, either refusal also sets metaInfo.partnerOps.retryAfterBySkill.mpopp-funding (to the start date, or a week on for an agreement that is over) and records a SKIPPED_NO_CHANGE run, spending no try. An offer Suger holds no agreement for is refused as well; the closed-deal, blank-field, never-share, 24-hour CRM-edit and re-score rules above apply only to referral changes, while the 3-tries-per-skill limit applies to both.
     * propose an AWS referral update for a person to approve
     * @param orgId Organization ID
     * @param referralId Referral ID
     * @param data The proposal or outcome
     */
    public proposeCosellReferralUpdate(orgId: string, referralId: string, data: ProposeCosellReferralUpdateRequest, _options?: ConfigurationOptions): Observable<CosellAgentReferralState> {
        return this.proposeCosellReferralUpdateWithHttpInfo(orgId, referralId, data, _options).pipe(map((apiResponse: HttpInfo<CosellAgentReferralState>) => apiResponse.data));
    }

    /**
     * Search the org\'s connected AWS partners by name. Returns matching partner connections — each item has `id`, `name`, and `awsAccountId` — usable as `partnerId` when creating an outbound AWS co-sell referral.  AWS-only. For Azure / GCP, partner selection happens through different mechanisms.  Use this when: user is drafting an AWS co-sell referral and needs to pick which connected partner to share with.
     * Search AWS connected partners by name
     * @param orgId Organization ID
     * @param query Search query (partner name)
     * @param [limit] Maximum results (default 20, max 100)
     */
    public searchPartnerConnectionsWithHttpInfo(orgId: string, query: string, limit?: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<StructsPartnerConnectionSearchResult>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.searchPartnerConnections(orgId, query, limit, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.searchPartnerConnectionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Search the org\'s connected AWS partners by name. Returns matching partner connections — each item has `id`, `name`, and `awsAccountId` — usable as `partnerId` when creating an outbound AWS co-sell referral.  AWS-only. For Azure / GCP, partner selection happens through different mechanisms.  Use this when: user is drafting an AWS co-sell referral and needs to pick which connected partner to share with.
     * Search AWS connected partners by name
     * @param orgId Organization ID
     * @param query Search query (partner name)
     * @param [limit] Maximum results (default 20, max 100)
     */
    public searchPartnerConnections(orgId: string, query: string, limit?: number, _options?: ConfigurationOptions): Observable<Array<StructsPartnerConnectionSearchResult>> {
        return this.searchPartnerConnectionsWithHttpInfo(orgId, query, limit, _options).pipe(map((apiResponse: HttpInfo<Array<StructsPartnerConnectionSearchResult>>) => apiResponse.data));
    }

    /**
     * Trigger a one-way sync for a specific referral. Controlled by `direction`: - OUTBOUND: CRM -> Suger -> Partner (push local changes to the cloud partner) - INBOUND (default): Partner -> Suger -> CRM (pull partner-side updates into Suger and CRM)  This is the primary way to push a Suger-side edit to the partner after calling UpdateCosellReferral, and to refresh Suger with the partner\'s latest stage/status for an inbound referral.  Side effect: for AWS / Azure / GCP, calls the partner API (AWS ACE / Azure Partner Center / GCP) and writes back to Suger DB + linked CRM record (Salesforce / HubSpot / Dynamics 365).  ORACLE (Oracle CCE): INBOUND re-reads the engagement from Oracle. OUTBOUND maps the linked Salesforce opportunity through the org\'s SALESFORCE -> ORACLE field mapping and, when it yields `outcome` WON or LOST on an engagement the partner accepted, reports that deal outcome to Oracle once; read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). When the mapping yields `contacts` (partner sales reps, e.g. from the Opportunity Owner), the reps Oracle does not have are appended; read `info.oracleCcePartnerContactsWrite.state`. Without a saved SALESFORCE -> ORACLE mapping, or a linked opportunity, OUTBOUND answers 400.  Cloud referrals (AWS / AZURE / GCP / ORACLE) only: a SUGER referral answers 400 naming the AI service operation SyncSugerCosellReferral, which synchronizes its linked CRM record.  Use this when: user wants to \"submit\", \"push\", \"refresh\", or \"sync\" one referral.
     * Sync a single co-sell referral with the partner / CRM
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     * @param [direction] Sync direction: INBOUND or OUTBOUND (default INBOUND)
     */
    public syncSingleReferralWithHttpInfo(orgId: string, referralId: string, direction?: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionDetails>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.syncSingleReferral(orgId, referralId, direction, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.syncSingleReferralWithHttpInfo(rsp)));
            }));
    }

    /**
     * Trigger a one-way sync for a specific referral. Controlled by `direction`: - OUTBOUND: CRM -> Suger -> Partner (push local changes to the cloud partner) - INBOUND (default): Partner -> Suger -> CRM (pull partner-side updates into Suger and CRM)  This is the primary way to push a Suger-side edit to the partner after calling UpdateCosellReferral, and to refresh Suger with the partner\'s latest stage/status for an inbound referral.  Side effect: for AWS / Azure / GCP, calls the partner API (AWS ACE / Azure Partner Center / GCP) and writes back to Suger DB + linked CRM record (Salesforce / HubSpot / Dynamics 365).  ORACLE (Oracle CCE): INBOUND re-reads the engagement from Oracle. OUTBOUND maps the linked Salesforce opportunity through the org\'s SALESFORCE -> ORACLE field mapping and, when it yields `outcome` WON or LOST on an engagement the partner accepted, reports that deal outcome to Oracle once; read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). When the mapping yields `contacts` (partner sales reps, e.g. from the Opportunity Owner), the reps Oracle does not have are appended; read `info.oracleCcePartnerContactsWrite.state`. Without a saved SALESFORCE -> ORACLE mapping, or a linked opportunity, OUTBOUND answers 400.  Cloud referrals (AWS / AZURE / GCP / ORACLE) only: a SUGER referral answers 400 naming the AI service operation SyncSugerCosellReferral, which synchronizes its linked CRM record.  Use this when: user wants to \"submit\", \"push\", \"refresh\", or \"sync\" one referral.
     * Sync a single co-sell referral with the partner / CRM
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     * @param [direction] Sync direction: INBOUND or OUTBOUND (default INBOUND)
     */
    public syncSingleReferral(orgId: string, referralId: string, direction?: string, _options?: ConfigurationOptions): Observable<OperationExecutionDetails> {
        return this.syncSingleReferralWithHttpInfo(orgId, referralId, direction, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionDetails>) => apiResponse.data));
    }

    /**
     * Update fields of an existing co-sell referral. Used primarily for business field edits (amount, close date, contacts, etc.). Supports AWS / AZURE / GCP. A SUGER referral (shared with a partner company through Suger) is updated by the AI service operation UpdateSugerCosellReferral; this operation answers 400 naming it.  Send only the fields being changed (for AWS and AZURE this requires `merge=true`, see Partial updates below).  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED.  IMPORTANT: do not use this to fix a CREATE_FAILED referral (AWS/AZURE/GCP) -- it was never accepted by the partner, so there is nothing to update, and resubmitting has different validation rules than editing an existing one. Fetch the referral with GetCosellReferral and resubmit it by calling CreateCosellReferral again with the same `id`. For AWS this call is rejected with a 400 naming that fix.  IMPORTANT: For AWS the unified `status` is recomputed server-side from `info.aceOpportunityV2.lifeCycle`; passing a top-level `status` is not the way to drive state transitions. Instead, edit the partner-specific lifecycle fields and let the server derive `status`.  For AWS inbound referrals, sending a body with `info.aceEngagementInvitation` (and no `info.aceOpportunityV2`) triggers the accept/reject engagement-invitation flow.  For AWS / AZURE / GCP, a successful update pushes the change to the cloud partner by itself (the outbound sync starts automatically); do not call SyncSingleReferral afterwards. The one exception: when the org\'s referral approval process is on and the referral is not yet approved or submitted, the update is saved as a draft and nothing is sent until it is approved. Content updates to a CLOSED_WON / Launched or CLOSED_LOST AWS referral are accepted but not sent. A 200 means the change is saved, not that the partner accepted it: the response\'s `workflowID` is that push, so poll GetOperationV2 with it (URL-encoded) until its status leaves Running. Completed means the partner took the change; Failed means it refused, and the partner\'s reason is added to the referral\'s `errorMessages`.  Partial updates (AWS and AZURE): pass `merge=true` and send only the fields you are changing, plus `\"partner\"` (`AWS` or `AZURE`), which is always required. The body is merged onto the stored referral: a field you omit keeps its stored value, a field you send replaces it, and an explicit `null` clears it. Objects merge key by key; lists (contacts, solutions) are replaced whole, so send the complete list when you change one. `info.aceOpportunityV2.lifeCycle.reviewStatus` and `.stage` are the exception to the null rule: they cannot be cleared, and sending them as `null` keeps the stored value and does not empty them — the referral\'s status is derived from the review status, and an empty review status maps to `DELETED`. Sending the same field under two spellings (e.g. `lifeCycle` and `LifeCycle`) is rejected with 400. Merging covers the referral\'s top-level fields and the partner\'s own `info` sub-document (`info.aceOpportunityV2` for AWS, `info.microsoftReferralSet.self` for AZURE); other `info` sub-documents such as `aceEngagementInvitation` are not preserved by an update. `merge=true` is rejected with 400 when combined with `isLinkageUpdate=true`, and for engagement invitation accept/reject — send the full referral body for those. Without `merge=true` the body replaces the referral\'s stored content, so every field must be sent. AI agents and MCP clients should always use `merge=true`. An AI agent -- an org OAuth app token through the Suger MCP server -- cannot update AZURE referrals at all (see AZURE updates below). For AWS, an AI agent\'s update keeps only the opportunity fields whose value differs from the stored one (text compared ignoring case and spacing, lists in any order); when none is left nothing is saved and the call returns 200 with no body.  An AWS referral that AWS is still reviewing (status IN_REVIEW, `lifeCycle.reviewStatus` `Submitted` or `In review`) cannot be edited at all. The update is refused before anything is sent to ACE and before anything is written: the call returns 500 and its message ends with `cannot update opportunity, status: <reviewStatus>`, and the stored referral is left exactly as it was -- its status stays IN_REVIEW and nothing is added to `errorMessages`. Wait for the review to reach Approved or Action Required, then retry.  AZURE updates are refused for AI agents (an org OAuth client calling through the Suger MCP): the call returns 400 `AI agents cannot update AZURE referrals` with or without `merge=true`, because the AI-agent write rules exist for AWS only. A person using the Suger MCP with their own login is not affected.  AZURE updates: with `merge=true`, send only what changes under `info.microsoftReferralSet.self` (e.g. `{\"partner\":\"AZURE\",\"info\":{\"microsoftReferralSet\":{\"self\":{\"details\":{\"notes\":\"...\"}}}}}`); everything else keeps its stored value, including `status`, `substatus`, `salesStage`, `direction`, `customerProfile`, `consent` and the CRM links. The update does not change the unified `status` itself: it follows once the outbound sync has pushed the change to Partner Center. Without `merge=true` the body replaces: fetch the referral with GetCosellReferral, edit `info.microsoftReferralSet.self`, and send the whole referral back with `partner` AZURE. Either way, read-only fields (including `id`, `engagementId`, `type`, `eTag`, `organizationId`, `mpnId`, `expirationDateTime` and timestamps) keep their stored values whatever you send. `name`, `details`, `details.requirements`, `team` and `target` cannot be removed (400, including an explicit `null` with `merge=true`). In a full-replace body, `status`, `substatus` and `salesStage` must be echoed or the update is rejected -- a stored `salesStage` with none sent back fails as `Invalid sales stage \'\'`. `registrations` are preserved. `details.requirements` itself cannot be removed, but the `additionalRequirements.attributes` under it can: omit them and the solution area, conversation and marketplace intent are cleared without an error. Everything else a full-replace body omits is dropped: `customerProfile`, `consent` and `details.notes` are emptied, and the top-level CRM links (`salesforceOpportunityId`, `salesforceAccountId`, `salesforceReferralId`, `hubspotDealId`, `dynamics365OpportunityId`) are cleared. `direction`, `externalReferenceId` (your CRM cross-reference in Partner Center), `inviteContext` (the Microsoft assistance request on a co-sell), `qualification`, `campaignId` and `statusReason` are dropped too. Echo `direction` back exactly as the read returned it, Outgoing or Incoming -- the unified status is derived from it. That list is illustrative, not exhaustive: send back the body GetCosellReferral returned with your edit applied; do not assemble a minimal one. Note that the note field is `details.notes`; there is no `self.notes`, and a value sent there is silently discarded. Microsoft\'s copy of a co-sell (`info.microsoftReferralSet.connected`) is never changed by an update.  ORACLE referrals (Oracle CCE) mirror Oracle\'s engagement and cannot be edited. The only accepted update is the partner\'s irreversible accept or decline, sent as `info.oracleCceDecision` on a referral in `PENDING_ACCEPTANCE`: `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"ACCEPT\",\"salesReps\":[{\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primary\":true}]}}}` (at least one rep, exactly one primary, phone 7-15 digits after removing spaces, dashes, dots, brackets and a leading +) or `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"DECLINE\",\"reason\":\"...\"}}}`. Every other field in the body is ignored. 200 means Suger accepted the request, not that Oracle has; read `info.oracleCceDecision.state` (PENDING, then CONFIRMED, CONFLICT or FAILED) with GetCosellReferral. A decision already pending or confirmed, or a referral that is not pending acceptance, returns 409; a FAILED decision may be submitted again. Once Oracle shows the engagement accepted, the partner can report the deal outcome by hand with `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceOutcome\":{\"outcome\":\"WON\",\"notes\":\"...\"}}}` (WON or LOST, notes optional, at most 4000 characters); read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). An outcome is reported once: one already pending or settled, or an engagement Oracle does not show accepted, returns 409; a FAILED outcome may be submitted again. To add partner sales reps to an accepted engagement, send the reps wanted as `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceEngagement\":{\"contacts\":[{\"contactType\":\"PARTNER_SALES_REP\",\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primaryFlag\":true}]}}}`: Oracle can only append, so Suger sends just the reps (matched by email) Oracle does not have, and a rep marked primary that Oracle has but not as primary is appended again as primary; reps Oracle has that the list lacks, and other contact types, are left alone. At most one primary; each rep sent needs a name, a valid email and a phone of 7-15 digits; nothing new returns 400. Read `info.oracleCcePartnerContactsWrite.state` (PENDING, then CONFIRMED or FAILED); a write still pending, or an engagement Oracle does not show accepted, returns 409. Send only one of `oracleCceDecision`, `oracleCceOutcome` and `oracleCceEngagement.contacts`. When the referral approval process holds an outbound ORACLE referral as a DRAFT, an approver declines it or asks for changes with `{\"partner\":\"ORACLE\",\"approvalInfo\":{\"approvalStatus\":\"Declined\",\"message\":\"...\"}}` (or `\"Action Required\"`); the draft stays a DRAFT and nothing is sent to Oracle. Any other referral returns 400. `merge=true` returns 400, and AI agents cannot accept, decline, report an outcome or add sales reps (400).  Use this when: user wants to edit a cloud referral\'s fields, progress an AWS inbound referral via invitation accept/reject, or accept/decline an Oracle CCE referral.
     * Update a co-sell referral (incl. status / stage transitions)
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     * @param data Cosell referral update data
     * @param [isLinkageUpdate] When true, persist ONLY the CRM-linkage fields (salesforceOpportunityId / salesforceAccountId / hubspotDealId / dynamics365OpportunityId) and skip the partner update validator and outbound sync. The body\&#39;s partner-opportunity content is ignored. Use this for an account/opportunity match that must link even when the referral\&#39;s partner-opp would otherwise fail validation (e.g. an AWS referral at Committed stage still carrying solution \\
     * @param [merge] AWS and AZURE. Merge the body onto the stored referral, so it does not replace the whole record: omitted fields keep their stored values. The body must still set partner to AWS or AZURE. AI agents (an org OAuth app token through the Suger MCP server) can merge AWS referrals only. See the endpoint description for the full merge contract, its exceptions, and the cases that return 400.
     * @param [agentSkillId] AI agents only, AWS: the id of the skill the update follows (e.g. referral-repair), recorded in the referral\&#39;s agent history and counted toward that skill\&#39;s 3-try limit. Ignored for other callers.
     * @param [agentRunId] AI agents only, AWS: the agent run the update belongs to, recorded in the referral\&#39;s agent history. Set by Suger\&#39;s own agent. Ignored for other callers.
     */
    public updateCosellReferralWithHttpInfo(orgId: string, referralId: string, data: OrmCosellReferral, isLinkageUpdate?: boolean, merge?: boolean, agentSkillId?: string, agentRunId?: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionDetails>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateCosellReferral(orgId, referralId, data, isLinkageUpdate, merge, agentSkillId, agentRunId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateCosellReferralWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update fields of an existing co-sell referral. Used primarily for business field edits (amount, close date, contacts, etc.). Supports AWS / AZURE / GCP. A SUGER referral (shared with a partner company through Suger) is updated by the AI service operation UpdateSugerCosellReferral; this operation answers 400 naming it.  Send only the fields being changed (for AWS and AZURE this requires `merge=true`, see Partial updates below).  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED.  IMPORTANT: do not use this to fix a CREATE_FAILED referral (AWS/AZURE/GCP) -- it was never accepted by the partner, so there is nothing to update, and resubmitting has different validation rules than editing an existing one. Fetch the referral with GetCosellReferral and resubmit it by calling CreateCosellReferral again with the same `id`. For AWS this call is rejected with a 400 naming that fix.  IMPORTANT: For AWS the unified `status` is recomputed server-side from `info.aceOpportunityV2.lifeCycle`; passing a top-level `status` is not the way to drive state transitions. Instead, edit the partner-specific lifecycle fields and let the server derive `status`.  For AWS inbound referrals, sending a body with `info.aceEngagementInvitation` (and no `info.aceOpportunityV2`) triggers the accept/reject engagement-invitation flow.  For AWS / AZURE / GCP, a successful update pushes the change to the cloud partner by itself (the outbound sync starts automatically); do not call SyncSingleReferral afterwards. The one exception: when the org\'s referral approval process is on and the referral is not yet approved or submitted, the update is saved as a draft and nothing is sent until it is approved. Content updates to a CLOSED_WON / Launched or CLOSED_LOST AWS referral are accepted but not sent. A 200 means the change is saved, not that the partner accepted it: the response\'s `workflowID` is that push, so poll GetOperationV2 with it (URL-encoded) until its status leaves Running. Completed means the partner took the change; Failed means it refused, and the partner\'s reason is added to the referral\'s `errorMessages`.  Partial updates (AWS and AZURE): pass `merge=true` and send only the fields you are changing, plus `\"partner\"` (`AWS` or `AZURE`), which is always required. The body is merged onto the stored referral: a field you omit keeps its stored value, a field you send replaces it, and an explicit `null` clears it. Objects merge key by key; lists (contacts, solutions) are replaced whole, so send the complete list when you change one. `info.aceOpportunityV2.lifeCycle.reviewStatus` and `.stage` are the exception to the null rule: they cannot be cleared, and sending them as `null` keeps the stored value and does not empty them — the referral\'s status is derived from the review status, and an empty review status maps to `DELETED`. Sending the same field under two spellings (e.g. `lifeCycle` and `LifeCycle`) is rejected with 400. Merging covers the referral\'s top-level fields and the partner\'s own `info` sub-document (`info.aceOpportunityV2` for AWS, `info.microsoftReferralSet.self` for AZURE); other `info` sub-documents such as `aceEngagementInvitation` are not preserved by an update. `merge=true` is rejected with 400 when combined with `isLinkageUpdate=true`, and for engagement invitation accept/reject — send the full referral body for those. Without `merge=true` the body replaces the referral\'s stored content, so every field must be sent. AI agents and MCP clients should always use `merge=true`. An AI agent -- an org OAuth app token through the Suger MCP server -- cannot update AZURE referrals at all (see AZURE updates below). For AWS, an AI agent\'s update keeps only the opportunity fields whose value differs from the stored one (text compared ignoring case and spacing, lists in any order); when none is left nothing is saved and the call returns 200 with no body.  An AWS referral that AWS is still reviewing (status IN_REVIEW, `lifeCycle.reviewStatus` `Submitted` or `In review`) cannot be edited at all. The update is refused before anything is sent to ACE and before anything is written: the call returns 500 and its message ends with `cannot update opportunity, status: <reviewStatus>`, and the stored referral is left exactly as it was -- its status stays IN_REVIEW and nothing is added to `errorMessages`. Wait for the review to reach Approved or Action Required, then retry.  AZURE updates are refused for AI agents (an org OAuth client calling through the Suger MCP): the call returns 400 `AI agents cannot update AZURE referrals` with or without `merge=true`, because the AI-agent write rules exist for AWS only. A person using the Suger MCP with their own login is not affected.  AZURE updates: with `merge=true`, send only what changes under `info.microsoftReferralSet.self` (e.g. `{\"partner\":\"AZURE\",\"info\":{\"microsoftReferralSet\":{\"self\":{\"details\":{\"notes\":\"...\"}}}}}`); everything else keeps its stored value, including `status`, `substatus`, `salesStage`, `direction`, `customerProfile`, `consent` and the CRM links. The update does not change the unified `status` itself: it follows once the outbound sync has pushed the change to Partner Center. Without `merge=true` the body replaces: fetch the referral with GetCosellReferral, edit `info.microsoftReferralSet.self`, and send the whole referral back with `partner` AZURE. Either way, read-only fields (including `id`, `engagementId`, `type`, `eTag`, `organizationId`, `mpnId`, `expirationDateTime` and timestamps) keep their stored values whatever you send. `name`, `details`, `details.requirements`, `team` and `target` cannot be removed (400, including an explicit `null` with `merge=true`). In a full-replace body, `status`, `substatus` and `salesStage` must be echoed or the update is rejected -- a stored `salesStage` with none sent back fails as `Invalid sales stage \'\'`. `registrations` are preserved. `details.requirements` itself cannot be removed, but the `additionalRequirements.attributes` under it can: omit them and the solution area, conversation and marketplace intent are cleared without an error. Everything else a full-replace body omits is dropped: `customerProfile`, `consent` and `details.notes` are emptied, and the top-level CRM links (`salesforceOpportunityId`, `salesforceAccountId`, `salesforceReferralId`, `hubspotDealId`, `dynamics365OpportunityId`) are cleared. `direction`, `externalReferenceId` (your CRM cross-reference in Partner Center), `inviteContext` (the Microsoft assistance request on a co-sell), `qualification`, `campaignId` and `statusReason` are dropped too. Echo `direction` back exactly as the read returned it, Outgoing or Incoming -- the unified status is derived from it. That list is illustrative, not exhaustive: send back the body GetCosellReferral returned with your edit applied; do not assemble a minimal one. Note that the note field is `details.notes`; there is no `self.notes`, and a value sent there is silently discarded. Microsoft\'s copy of a co-sell (`info.microsoftReferralSet.connected`) is never changed by an update.  ORACLE referrals (Oracle CCE) mirror Oracle\'s engagement and cannot be edited. The only accepted update is the partner\'s irreversible accept or decline, sent as `info.oracleCceDecision` on a referral in `PENDING_ACCEPTANCE`: `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"ACCEPT\",\"salesReps\":[{\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primary\":true}]}}}` (at least one rep, exactly one primary, phone 7-15 digits after removing spaces, dashes, dots, brackets and a leading +) or `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"DECLINE\",\"reason\":\"...\"}}}`. Every other field in the body is ignored. 200 means Suger accepted the request, not that Oracle has; read `info.oracleCceDecision.state` (PENDING, then CONFIRMED, CONFLICT or FAILED) with GetCosellReferral. A decision already pending or confirmed, or a referral that is not pending acceptance, returns 409; a FAILED decision may be submitted again. Once Oracle shows the engagement accepted, the partner can report the deal outcome by hand with `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceOutcome\":{\"outcome\":\"WON\",\"notes\":\"...\"}}}` (WON or LOST, notes optional, at most 4000 characters); read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). An outcome is reported once: one already pending or settled, or an engagement Oracle does not show accepted, returns 409; a FAILED outcome may be submitted again. To add partner sales reps to an accepted engagement, send the reps wanted as `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceEngagement\":{\"contacts\":[{\"contactType\":\"PARTNER_SALES_REP\",\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primaryFlag\":true}]}}}`: Oracle can only append, so Suger sends just the reps (matched by email) Oracle does not have, and a rep marked primary that Oracle has but not as primary is appended again as primary; reps Oracle has that the list lacks, and other contact types, are left alone. At most one primary; each rep sent needs a name, a valid email and a phone of 7-15 digits; nothing new returns 400. Read `info.oracleCcePartnerContactsWrite.state` (PENDING, then CONFIRMED or FAILED); a write still pending, or an engagement Oracle does not show accepted, returns 409. Send only one of `oracleCceDecision`, `oracleCceOutcome` and `oracleCceEngagement.contacts`. When the referral approval process holds an outbound ORACLE referral as a DRAFT, an approver declines it or asks for changes with `{\"partner\":\"ORACLE\",\"approvalInfo\":{\"approvalStatus\":\"Declined\",\"message\":\"...\"}}` (or `\"Action Required\"`); the draft stays a DRAFT and nothing is sent to Oracle. Any other referral returns 400. `merge=true` returns 400, and AI agents cannot accept, decline, report an outcome or add sales reps (400).  Use this when: user wants to edit a cloud referral\'s fields, progress an AWS inbound referral via invitation accept/reject, or accept/decline an Oracle CCE referral.
     * Update a co-sell referral (incl. status / stage transitions)
     * @param orgId Organization ID
     * @param referralId Cosell Referral ID
     * @param data Cosell referral update data
     * @param [isLinkageUpdate] When true, persist ONLY the CRM-linkage fields (salesforceOpportunityId / salesforceAccountId / hubspotDealId / dynamics365OpportunityId) and skip the partner update validator and outbound sync. The body\&#39;s partner-opportunity content is ignored. Use this for an account/opportunity match that must link even when the referral\&#39;s partner-opp would otherwise fail validation (e.g. an AWS referral at Committed stage still carrying solution \\
     * @param [merge] AWS and AZURE. Merge the body onto the stored referral, so it does not replace the whole record: omitted fields keep their stored values. The body must still set partner to AWS or AZURE. AI agents (an org OAuth app token through the Suger MCP server) can merge AWS referrals only. See the endpoint description for the full merge contract, its exceptions, and the cases that return 400.
     * @param [agentSkillId] AI agents only, AWS: the id of the skill the update follows (e.g. referral-repair), recorded in the referral\&#39;s agent history and counted toward that skill\&#39;s 3-try limit. Ignored for other callers.
     * @param [agentRunId] AI agents only, AWS: the agent run the update belongs to, recorded in the referral\&#39;s agent history. Set by Suger\&#39;s own agent. Ignored for other callers.
     */
    public updateCosellReferral(orgId: string, referralId: string, data: OrmCosellReferral, isLinkageUpdate?: boolean, merge?: boolean, agentSkillId?: string, agentRunId?: string, _options?: ConfigurationOptions): Observable<OperationExecutionDetails> {
        return this.updateCosellReferralWithHttpInfo(orgId, referralId, data, isLinkageUpdate, merge, agentSkillId, agentRunId, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionDetails>) => apiResponse.data));
    }

    /**
     * Validate a mapped marketplace opportunity against the partner-specific schema (AWS ACE / Azure Partner Center / GCP). Returns schema violations and missing required fields WITHOUT creating or submitting anything.  Use this when: you are about to create or update a referral and want to catch missing required fields first. Runs as a pre-flight check before calling CreateCosellReferral or BatchCreateCosellReferrals.  The response also carries `duplicateOpenReferrals`: referrals already in this organization, for the same partner, whose title matches the one being validated and whose status is not yet concluded. It does not change `valid` and does not block creation — two referrals can legitimately share a title, such as a renewal or a phased project. When the list is non-empty, tell the seller which referrals matched and ask whether to continue before calling CreateCosellReferral.  `opportunity` is the bare partner object, not a whole referral: for AWS the `info.aceOpportunityV2` value, for AZURE the `info.createMicrosoftReferralRequest` value, for GCP the `info.gcpOpportunityV2` value. The verdict is stricter than CreateCosellReferral: values create fills in for you (for AZURE: country, currency, phone and marketplace intent) are reported missing here, and `normalizedOpportunity` shows the filled-in result.  When validating a change to a referral that already exists, pass its `referralId` so that referral is not reported as a duplicate of itself. Omit `referralId` for a referral that does not exist yet.
     * Dry-run validate a co-sell referral against partner schema
     * @param orgId Organization ID
     * @param body Validation request
     */
    public validateReferralWithHttpInfo(orgId: string, body: StructsValidateReferralRequest, _options?: ConfigurationOptions): Observable<HttpInfo<StructsValidateReferralResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.validateReferral(orgId, body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.validateReferralWithHttpInfo(rsp)));
            }));
    }

    /**
     * Validate a mapped marketplace opportunity against the partner-specific schema (AWS ACE / Azure Partner Center / GCP). Returns schema violations and missing required fields WITHOUT creating or submitting anything.  Use this when: you are about to create or update a referral and want to catch missing required fields first. Runs as a pre-flight check before calling CreateCosellReferral or BatchCreateCosellReferrals.  The response also carries `duplicateOpenReferrals`: referrals already in this organization, for the same partner, whose title matches the one being validated and whose status is not yet concluded. It does not change `valid` and does not block creation — two referrals can legitimately share a title, such as a renewal or a phased project. When the list is non-empty, tell the seller which referrals matched and ask whether to continue before calling CreateCosellReferral.  `opportunity` is the bare partner object, not a whole referral: for AWS the `info.aceOpportunityV2` value, for AZURE the `info.createMicrosoftReferralRequest` value, for GCP the `info.gcpOpportunityV2` value. The verdict is stricter than CreateCosellReferral: values create fills in for you (for AZURE: country, currency, phone and marketplace intent) are reported missing here, and `normalizedOpportunity` shows the filled-in result.  When validating a change to a referral that already exists, pass its `referralId` so that referral is not reported as a duplicate of itself. Omit `referralId` for a referral that does not exist yet.
     * Dry-run validate a co-sell referral against partner schema
     * @param orgId Organization ID
     * @param body Validation request
     */
    public validateReferral(orgId: string, body: StructsValidateReferralRequest, _options?: ConfigurationOptions): Observable<StructsValidateReferralResponse> {
        return this.validateReferralWithHttpInfo(orgId, body, _options).pipe(map((apiResponse: HttpInfo<StructsValidateReferralResponse>) => apiResponse.data));
    }

}

import { EntitlementApiRequestFactory, EntitlementApiResponseProcessor} from "../apis/EntitlementApi";
export class ObservableEntitlementApi {
    private requestFactory: EntitlementApiRequestFactory;
    private responseProcessor: EntitlementApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: EntitlementApiRequestFactory,
        responseProcessor?: EntitlementApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new EntitlementApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new EntitlementApiResponseProcessor();
    }

    /**
     * Add the credit amount to the given Entitlement. The credit amount is accumulated & saved in the current Entitlement Term of the given Entitlement.
     * add entitlement credit
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public addEntitlementCreditWithHttpInfo(orgId: string, entitlementId: string, data: AddEntitlementCreditParams, _options?: ConfigurationOptions): Observable<HttpInfo<AddEntitlementCreditResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.addEntitlementCredit(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.addEntitlementCreditWithHttpInfo(rsp)));
            }));
    }

    /**
     * Add the credit amount to the given Entitlement. The credit amount is accumulated & saved in the current Entitlement Term of the given Entitlement.
     * add entitlement credit
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public addEntitlementCredit(orgId: string, entitlementId: string, data: AddEntitlementCreditParams, _options?: ConfigurationOptions): Observable<AddEntitlementCreditResponse> {
        return this.addEntitlementCreditWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<AddEntitlementCreditResponse>) => apiResponse.data));
    }

    /**
     * Reprice the pending renewal offer to a seller-chosen in-range uplift (AWS). Runs asynchronously; returns the entitlement.
     * Adjust the renewal uplift for an entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param body Chosen uplift percentage
     */
    public adjustEntitlementRenewalUpliftWithHttpInfo(orgId: string, entitlementId: string, body: AwsRenewalAdjustUpliftInput, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.adjustEntitlementRenewalUplift(orgId, entitlementId, body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.adjustEntitlementRenewalUpliftWithHttpInfo(rsp)));
            }));
    }

    /**
     * Reprice the pending renewal offer to a seller-chosen in-range uplift (AWS). Runs asynchronously; returns the entitlement.
     * Adjust the renewal uplift for an entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param body Chosen uplift percentage
     */
    public adjustEntitlementRenewalUplift(orgId: string, entitlementId: string, body: AwsRenewalAdjustUpliftInput, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.adjustEntitlementRenewalUpliftWithHttpInfo(orgId, entitlementId, body, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Apply one billing addon to the given Entitlement. The entitlement status must be ACTIVE.
     * apply addon to entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public applyAddonToEntitlementWithHttpInfo(orgId: string, entitlementId: string, data: BillingAddonRecord, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.applyAddonToEntitlement(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.applyAddonToEntitlementWithHttpInfo(rsp)));
            }));
    }

    /**
     * Apply one billing addon to the given Entitlement. The entitlement status must be ACTIVE.
     * apply addon to entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public applyAddonToEntitlement(orgId: string, entitlementId: string, data: BillingAddonRecord, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.applyAddonToEntitlementWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Approve the given Entitlement. Only applicable to the Azure or GCP Entitlements with the status of \"PENDING_START\". Return 200 if the entitlement is already active.
     * approve entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public approveEntitlementWithHttpInfo(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.approveEntitlement(orgId, entitlementId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.approveEntitlementWithHttpInfo(rsp)));
            }));
    }

    /**
     * Approve the given Entitlement. Only applicable to the Azure or GCP Entitlements with the status of \"PENDING_START\". Return 200 if the entitlement is already active.
     * approve entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public approveEntitlement(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.approveEntitlementWithHttpInfo(orgId, entitlementId, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Cancel the active subscription. Azure cancels immediately (no body); AWS submits a cancellation request and requires a JSON body with reasonCode.
     * cancel entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param [data] Cancellation request body — reasonCode is required for AWS entitlements; ignored for Azure
     */
    public cancelEntitlementWithHttpInfo(orgId: string, entitlementId: string, data?: EntitlementCancellationRequestInput, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.cancelEntitlement(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.cancelEntitlementWithHttpInfo(rsp)));
            }));
    }

    /**
     * Cancel the active subscription. Azure cancels immediately (no body); AWS submits a cancellation request and requires a JSON body with reasonCode.
     * cancel entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param [data] Cancellation request body — reasonCode is required for AWS entitlements; ignored for Azure
     */
    public cancelEntitlement(orgId: string, entitlementId: string, data?: EntitlementCancellationRequestInput, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.cancelEntitlementWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Request AWS Marketplace refunds (billing adjustments) on invoices of an AWS entitlement. Each item refunds part or all of one invoice; call ListBillingRefundInvoices first to find the invoices and the most each one allows.  - `items`: 1 to 5 entries, each with `originalInvoiceId` and `adjustmentAmount` (greater than 0, before tax, and no more than the invoice\'s `maxAdjustmentAmount`). `agreementId` names the billing term the invoice belongs to; omit it for the current term. `currencyCode` defaults to the entitlement\'s currency. The same invoice id may appear under two different billing terms, but not twice under one. - `reasonCode` (required): one of INCORRECT_TERMS_ACCEPTED, INCORRECT_METERING, TEST_ENVIRONMENT_CHARGES, ALTERNATIVE_PROCUREMENT_CHANNEL, UNINTENDED_RENEWAL, BUYER_DISSATISFACTION, OTHER. - `description`: required when `reasonCode` is OTHER; at most 500 characters of letters, digits, spaces, line breaks and `-`, `!`, `?`, `.`.  An AWS entitlement can be adjusted whatever its status, including a cancelled or expired agreement; AWS decides per invoice, and a request AWS refuses ends SUBMIT_FAILED or FAILED, with AWS\'s message when AWS gives one. A deleted entitlement returns 404. Invoices issued by AWS EMEA SARL (`kycRefundRestricted` in ListBillingRefundInvoices) are rejected: AWS requires a KYC-verified user with MFA, so adjust them in the AWS Marketplace console. An invoice that already has an adjustment in progress is rejected too.  The call returns the created requests in status DRAFT and submits them to AWS in the background. Read their progress with ListBillingRefundRequests: PENDING_SUBMIT, then PENDING once AWS accepts the request (or SUBMIT_FAILED), then COMPLETED or FAILED. A refund AWS has processed cannot be undone.
     * create billing refund requests
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public createBillingRefundRequestsWithHttpInfo(orgId: string, entitlementId: string, data: CreateBillingRefundRequestsRequest, _options?: ConfigurationOptions): Observable<HttpInfo<Array<OrmBillingRefundRequest>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createBillingRefundRequests(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createBillingRefundRequestsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Request AWS Marketplace refunds (billing adjustments) on invoices of an AWS entitlement. Each item refunds part or all of one invoice; call ListBillingRefundInvoices first to find the invoices and the most each one allows.  - `items`: 1 to 5 entries, each with `originalInvoiceId` and `adjustmentAmount` (greater than 0, before tax, and no more than the invoice\'s `maxAdjustmentAmount`). `agreementId` names the billing term the invoice belongs to; omit it for the current term. `currencyCode` defaults to the entitlement\'s currency. The same invoice id may appear under two different billing terms, but not twice under one. - `reasonCode` (required): one of INCORRECT_TERMS_ACCEPTED, INCORRECT_METERING, TEST_ENVIRONMENT_CHARGES, ALTERNATIVE_PROCUREMENT_CHANNEL, UNINTENDED_RENEWAL, BUYER_DISSATISFACTION, OTHER. - `description`: required when `reasonCode` is OTHER; at most 500 characters of letters, digits, spaces, line breaks and `-`, `!`, `?`, `.`.  An AWS entitlement can be adjusted whatever its status, including a cancelled or expired agreement; AWS decides per invoice, and a request AWS refuses ends SUBMIT_FAILED or FAILED, with AWS\'s message when AWS gives one. A deleted entitlement returns 404. Invoices issued by AWS EMEA SARL (`kycRefundRestricted` in ListBillingRefundInvoices) are rejected: AWS requires a KYC-verified user with MFA, so adjust them in the AWS Marketplace console. An invoice that already has an adjustment in progress is rejected too.  The call returns the created requests in status DRAFT and submits them to AWS in the background. Read their progress with ListBillingRefundRequests: PENDING_SUBMIT, then PENDING once AWS accepts the request (or SUBMIT_FAILED), then COMPLETED or FAILED. A refund AWS has processed cannot be undone.
     * create billing refund requests
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public createBillingRefundRequests(orgId: string, entitlementId: string, data: CreateBillingRefundRequestsRequest, _options?: ConfigurationOptions): Observable<Array<OrmBillingRefundRequest>> {
        return this.createBillingRefundRequestsWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<Array<OrmBillingRefundRequest>>) => apiResponse.data));
    }

    /**
     * Create a new entitlement for the given buyer & offer. Only applicable to non cloud billing partners.
     * create entitlement
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public createEntitlementWithHttpInfo(orgId: string, data: CreateEntitlementParams, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createEntitlement(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createEntitlementWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new entitlement for the given buyer & offer. Only applicable to non cloud billing partners.
     * create entitlement
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public createEntitlement(orgId: string, data: CreateEntitlementParams, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.createEntitlementWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Delete the entitlement term by the given entitlement ID and entitlement term ID. Only allow to delete the divided entitlement term.
     * delete entitlement term
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param entitlementTermId Entitlement Term ID
     */
    public deleteEntitlementTermWithHttpInfo(orgId: string, entitlementId: string, entitlementTermId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteEntitlementTerm(orgId, entitlementId, entitlementTermId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteEntitlementTermWithHttpInfo(rsp)));
            }));
    }

    /**
     * Delete the entitlement term by the given entitlement ID and entitlement term ID. Only allow to delete the divided entitlement term.
     * delete entitlement term
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param entitlementTermId Entitlement Term ID
     */
    public deleteEntitlementTerm(orgId: string, entitlementId: string, entitlementTermId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.deleteEntitlementTermWithHttpInfo(orgId, entitlementId, entitlementTermId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Divide the commit equally from the given entitlement into sub entitlement terms based on the given time periods.
     * divide entitlement commit
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public divideEntitlementCommitWithHttpInfo(orgId: string, entitlementId: string, data: DivideEntitlementCommitParams, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.divideEntitlementCommit(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.divideEntitlementCommitWithHttpInfo(rsp)));
            }));
    }

    /**
     * Divide the commit equally from the given entitlement into sub entitlement terms based on the given time periods.
     * divide entitlement commit
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public divideEntitlementCommit(orgId: string, entitlementId: string, data: DivideEntitlementCommitParams, _options?: ConfigurationOptions): Observable<string> {
        return this.divideEntitlementCommitWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Get the entitlement by ID.
     * get entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public getEntitlementWithHttpInfo(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getEntitlement(orgId, entitlementId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getEntitlementWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the entitlement by ID.
     * get entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public getEntitlement(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.getEntitlementWithHttpInfo(orgId, entitlementId, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Returns a presigned S3 URL for the agreement PDF of the given AWS entitlement. The URL is valid for 24 hours. Returns 404 if no agreement PDF has been synced yet.
     * get entitlement agreement PDF
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public getEntitlementPdfWithHttpInfo(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getEntitlementPdf(orgId, entitlementId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getEntitlementPdfWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a presigned S3 URL for the agreement PDF of the given AWS entitlement. The URL is valid for 24 hours. Returns 404 if no agreement PDF has been synced yet.
     * get entitlement agreement PDF
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public getEntitlementPdf(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.getEntitlementPdfWithHttpInfo(orgId, entitlementId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Return the pending draft renewal offer as a WorkloadOffer so the seller can resume editing it (AWS). 404 when there is no draft.
     * Get the draft renewal offer for an entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public getEntitlementRenewalDraftOfferWithHttpInfo(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadOffer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getEntitlementRenewalDraftOffer(orgId, entitlementId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getEntitlementRenewalDraftOfferWithHttpInfo(rsp)));
            }));
    }

    /**
     * Return the pending draft renewal offer as a WorkloadOffer so the seller can resume editing it (AWS). 404 when there is no draft.
     * Get the draft renewal offer for an entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public getEntitlementRenewalDraftOffer(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<WorkloadOffer> {
        return this.getEntitlementRenewalDraftOfferWithHttpInfo(orgId, entitlementId, _options).pipe(map((apiResponse: HttpInfo<WorkloadOffer>) => apiResponse.data));
    }

    /**
     * Get the entitlement term by ID.
     * get entitlement term
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param entitlementTermId Entitlement Term ID
     */
    public getEntitlementTermWithHttpInfo(orgId: string, entitlementId: string, entitlementTermId: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlementTerm>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getEntitlementTerm(orgId, entitlementId, entitlementTermId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getEntitlementTermWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the entitlement term by ID.
     * get entitlement term
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param entitlementTermId Entitlement Term ID
     */
    public getEntitlementTerm(orgId: string, entitlementId: string, entitlementTermId: string, _options?: ConfigurationOptions): Observable<WorkloadEntitlementTerm> {
        return this.getEntitlementTermWithHttpInfo(orgId, entitlementId, entitlementTermId, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlementTerm>) => apiResponse.data));
    }

    /**
     * List the invoices of an AWS entitlement that can still be refunded, for one billing term. Use it to pick the `invoiceId`, `agreementId` and amount for CreateBillingRefundRequests.  Each invoice carries `maxAdjustmentAmount`, the most that can still be refunded on it before tax; only invoices with an amount left are listed. An invoice with `kycRefundRestricted` true was issued by AWS EMEA SARL: AWS requires a KYC-verified user with MFA to refund it, so it cannot be refunded through this API and has to be adjusted in the AWS Marketplace console.  `agreementId` selects the billing term and must be one of this entitlement\'s terms; omit it for the current term. Billing adjustments are AWS only; any other entitlement returns 400. The entitlement\'s status does not matter: AWS decides per invoice which invoices can still be adjusted, including on a cancelled or expired agreement. A deleted entitlement returns 404.
     * list refundable invoices
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param [agreementId] Billing term\&#39;s marketplace agreement id; defaults to the current term
     */
    public listBillingRefundInvoicesWithHttpInfo(orgId: string, entitlementId: string, agreementId?: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<RefundableInvoice>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listBillingRefundInvoices(orgId, entitlementId, agreementId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listBillingRefundInvoicesWithHttpInfo(rsp)));
            }));
    }

    /**
     * List the invoices of an AWS entitlement that can still be refunded, for one billing term. Use it to pick the `invoiceId`, `agreementId` and amount for CreateBillingRefundRequests.  Each invoice carries `maxAdjustmentAmount`, the most that can still be refunded on it before tax; only invoices with an amount left are listed. An invoice with `kycRefundRestricted` true was issued by AWS EMEA SARL: AWS requires a KYC-verified user with MFA to refund it, so it cannot be refunded through this API and has to be adjusted in the AWS Marketplace console.  `agreementId` selects the billing term and must be one of this entitlement\'s terms; omit it for the current term. Billing adjustments are AWS only; any other entitlement returns 400. The entitlement\'s status does not matter: AWS decides per invoice which invoices can still be adjusted, including on a cancelled or expired agreement. A deleted entitlement returns 404.
     * list refundable invoices
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param [agreementId] Billing term\&#39;s marketplace agreement id; defaults to the current term
     */
    public listBillingRefundInvoices(orgId: string, entitlementId: string, agreementId?: string, _options?: ConfigurationOptions): Observable<Array<RefundableInvoice>> {
        return this.listBillingRefundInvoicesWithHttpInfo(orgId, entitlementId, agreementId, _options).pipe(map((apiResponse: HttpInfo<Array<RefundableInvoice>>) => apiResponse.data));
    }

    /**
     * List the refund requests of an entitlement, newest first, with filtering, sorting and pagination using the CRUD query language.  Use it to follow requests made with CreateBillingRefundRequests: `status` is DRAFT when created, PENDING_SUBMIT while it is being sent to AWS, SUBMIT_FAILED if AWS refused it, PENDING once AWS accepted it, then COMPLETED or FAILED when AWS has processed it.
     * list billing refund requests
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param [pageSize] Number of items per page (default 10, max 200)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,status:asc\&#39; or \&#39;-creation_time,status\&#39;)
     */
    public listBillingRefundRequestsWithHttpInfo(orgId: string, entitlementId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseOrmBillingRefundRequest>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listBillingRefundRequests(orgId, entitlementId, pageSize, pageNumber, q, s, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listBillingRefundRequestsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List the refund requests of an entitlement, newest first, with filtering, sorting and pagination using the CRUD query language.  Use it to follow requests made with CreateBillingRefundRequests: `status` is DRAFT when created, PENDING_SUBMIT while it is being sent to AWS, SUBMIT_FAILED if AWS refused it, PENDING once AWS accepted it, then COMPLETED or FAILED when AWS has processed it.
     * list billing refund requests
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param [pageSize] Number of items per page (default 10, max 200)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,status:asc\&#39; or \&#39;-creation_time,status\&#39;)
     */
    public listBillingRefundRequests(orgId: string, entitlementId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseOrmBillingRefundRequest> {
        return this.listBillingRefundRequestsWithHttpInfo(orgId, entitlementId, pageSize, pageNumber, q, s, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseOrmBillingRefundRequest>) => apiResponse.data));
    }

    /**
     * List entitlement cancellation requests with filtering, sorting, and pagination.
     * list entitlement cancellation requests
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param [pageSize] Number of items per page (default 10, max 200)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;created_at:desc,status:asc\&#39;)
     */
    public listEntitlementCancellationRequestsWithHttpInfo(orgId: string, entitlementId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseOrmEntitlementCancellationRequest>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listEntitlementCancellationRequests(orgId, entitlementId, pageSize, pageNumber, q, s, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listEntitlementCancellationRequestsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List entitlement cancellation requests with filtering, sorting, and pagination.
     * list entitlement cancellation requests
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param [pageSize] Number of items per page (default 10, max 200)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;created_at:desc,status:asc\&#39;)
     */
    public listEntitlementCancellationRequests(orgId: string, entitlementId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseOrmEntitlementCancellationRequest> {
        return this.listEntitlementCancellationRequestsWithHttpInfo(orgId, entitlementId, pageSize, pageNumber, q, s, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseOrmEntitlementCancellationRequest>) => apiResponse.data));
    }

    /**
     * List all Entitlement Terms of the given Entitlement.
     * list entitlement terms
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public listEntitlementTermsWithHttpInfo(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<WorkloadEntitlementTerm>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listEntitlementTerms(orgId, entitlementId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listEntitlementTermsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List all Entitlement Terms of the given Entitlement.
     * list entitlement terms
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public listEntitlementTerms(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<Array<WorkloadEntitlementTerm>> {
        return this.listEntitlementTermsWithHttpInfo(orgId, entitlementId, _options).pipe(map((apiResponse: HttpInfo<Array<WorkloadEntitlementTerm>>) => apiResponse.data));
    }

    /**
     * List entitlements under the given organization with pagination and optional filters. NOTE: limit defaults to 1000 — always pass one. Use QueryEntitlements when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.
     * list entitlements
     * @param orgId Organization ID
     * @param [partner] filter by partner
     * @param [productId] filter by productId
     * @param [offerId] filter by offerId
     * @param [buyerId] filter by buyerId
     * @param [externalId] filter by externalId
     * @param [awsAccountId] filter by awsAccountId of the entitlement buyer
     * @param [hubspotDealId] filter by hubspotDealId
     * @param [salesforceOpportunityId] filter by salesforceOpportunityId
     * @param [dynamics365OpportunityId] filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces)
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listEntitlementsWithHttpInfo(orgId: string, partner?: string, productId?: string, offerId?: string, buyerId?: string, externalId?: string, awsAccountId?: string, hubspotDealId?: string, salesforceOpportunityId?: string, dynamics365OpportunityId?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<WorkloadEntitlement>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listEntitlements(orgId, partner, productId, offerId, buyerId, externalId, awsAccountId, hubspotDealId, salesforceOpportunityId, dynamics365OpportunityId, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listEntitlementsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List entitlements under the given organization with pagination and optional filters. NOTE: limit defaults to 1000 — always pass one. Use QueryEntitlements when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.
     * list entitlements
     * @param orgId Organization ID
     * @param [partner] filter by partner
     * @param [productId] filter by productId
     * @param [offerId] filter by offerId
     * @param [buyerId] filter by buyerId
     * @param [externalId] filter by externalId
     * @param [awsAccountId] filter by awsAccountId of the entitlement buyer
     * @param [hubspotDealId] filter by hubspotDealId
     * @param [salesforceOpportunityId] filter by salesforceOpportunityId
     * @param [dynamics365OpportunityId] filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces)
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listEntitlements(orgId: string, partner?: string, productId?: string, offerId?: string, buyerId?: string, externalId?: string, awsAccountId?: string, hubspotDealId?: string, salesforceOpportunityId?: string, dynamics365OpportunityId?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<Array<WorkloadEntitlement>> {
        return this.listEntitlementsWithHttpInfo(orgId, partner, productId, offerId, buyerId, externalId, awsAccountId, hubspotDealId, salesforceOpportunityId, dynamics365OpportunityId, limit, offset, _options).pipe(map((apiResponse: HttpInfo<Array<WorkloadEntitlement>>) => apiResponse.data));
    }

    /**
     * Expire the pending renewal offer so the agreement does not auto-renew (AWS). Runs asynchronously; returns the entitlement.
     * Opt out of auto-renewal for an entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public optOutEntitlementRenewalWithHttpInfo(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.optOutEntitlementRenewal(orgId, entitlementId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.optOutEntitlementRenewalWithHttpInfo(rsp)));
            }));
    }

    /**
     * Expire the pending renewal offer so the agreement does not auto-renew (AWS). Runs asynchronously; returns the entitlement.
     * Opt out of auto-renewal for an entitlement
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public optOutEntitlementRenewal(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.optOutEntitlementRenewalWithHttpInfo(orgId, entitlementId, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Query entitlements with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query entitlements
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,product_id:asc\&#39; or \&#39;-creation_time,product_id\&#39;)
     */
    public queryEntitlementsWithHttpInfo(orgId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseOrmWorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.queryEntitlements(orgId, pageSize, pageNumber, q, s, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.queryEntitlementsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Query entitlements with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query entitlements
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,product_id:asc\&#39; or \&#39;-creation_time,product_id\&#39;)
     */
    public queryEntitlements(orgId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseOrmWorkloadEntitlement> {
        return this.queryEntitlementsWithHttpInfo(orgId, pageSize, pageNumber, q, s, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseOrmWorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Schedule the cancellation of the given Entitlement.
     * schedule entitlement cancellation
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public scheduleEntitlementCancellationWithHttpInfo(orgId: string, entitlementId: string, data: CancellationSchedule, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.scheduleEntitlementCancellation(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.scheduleEntitlementCancellationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Schedule the cancellation of the given Entitlement.
     * schedule entitlement cancellation
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public scheduleEntitlementCancellation(orgId: string, entitlementId: string, data: CancellationSchedule, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.scheduleEntitlementCancellationWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Unschedule the cancellation of the given Entitlement.
     * unschedule entitlement cancellation
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public unscheduleEntitlementCancellationWithHttpInfo(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.unscheduleEntitlementCancellation(orgId, entitlementId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.unscheduleEntitlementCancellationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Unschedule the cancellation of the given Entitlement.
     * unschedule entitlement cancellation
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     */
    public unscheduleEntitlementCancellation(orgId: string, entitlementId: string, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.unscheduleEntitlementCancellationWithHttpInfo(orgId, entitlementId, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Update the meta info of the given entitlement.
     * update entitlement meta info
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data Entitlement meta info to update
     */
    public updateEntitlementMetaInfoWithHttpInfo(orgId: string, entitlementId: string, data: WorkloadMetaInfo, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadMetaInfo>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateEntitlementMetaInfo(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateEntitlementMetaInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the meta info of the given entitlement.
     * update entitlement meta info
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data Entitlement meta info to update
     */
    public updateEntitlementMetaInfo(orgId: string, entitlementId: string, data: WorkloadMetaInfo, _options?: ConfigurationOptions): Observable<WorkloadMetaInfo> {
        return this.updateEntitlementMetaInfoWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadMetaInfo>) => apiResponse.data));
    }

    /**
     * Update the name of the given Entitlement.
     * update entitlement name
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data UpdateEntitlementNameParams
     */
    public updateEntitlementNameWithHttpInfo(orgId: string, entitlementId: string, data: LibUpdateEntitlementNameParams, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateEntitlementName(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateEntitlementNameWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the name of the given Entitlement.
     * update entitlement name
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data UpdateEntitlementNameParams
     */
    public updateEntitlementName(orgId: string, entitlementId: string, data: LibUpdateEntitlementNameParams, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.updateEntitlementNameWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Update the price model of the given entitlement, such as recurring commits, billable dimensions. Only applicable to non cloud billing partners.
     * update entitlement price model
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data Entitlement price model update params
     */
    public updateEntitlementPriceModelWithHttpInfo(orgId: string, entitlementId: string, data: UpdateEntitlementPriceModelParams, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateEntitlementPriceModel(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateEntitlementPriceModelWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the price model of the given entitlement, such as recurring commits, billable dimensions. Only applicable to non cloud billing partners.
     * update entitlement price model
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data Entitlement price model update params
     */
    public updateEntitlementPriceModel(orgId: string, entitlementId: string, data: UpdateEntitlementPriceModelParams, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.updateEntitlementPriceModelWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Update the seat number for the active AZURE subscription.
     * update seat for the active AZURE subscription
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param newSeat New seat number
     */
    public updateEntitlementSeatWithHttpInfo(orgId: string, entitlementId: string, newSeat: number, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadEntitlement>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateEntitlementSeat(orgId, entitlementId, newSeat, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateEntitlementSeatWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the seat number for the active AZURE subscription.
     * update seat for the active AZURE subscription
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param newSeat New seat number
     */
    public updateEntitlementSeat(orgId: string, entitlementId: string, newSeat: number, _options?: ConfigurationOptions): Observable<WorkloadEntitlement> {
        return this.updateEntitlementSeatWithHttpInfo(orgId, entitlementId, newSeat, _options).pipe(map((apiResponse: HttpInfo<WorkloadEntitlement>) => apiResponse.data));
    }

    /**
     * Withdraw an entitlement cancellation request.
     * withdraw entitlement cancellation request
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data Withdraw request body
     */
    public withdrawEntitlementCancellationRequestWithHttpInfo(orgId: string, entitlementId: string, data: EntitlementCancellationRequestWithdraw, _options?: ConfigurationOptions): Observable<HttpInfo<OrmEntitlementCancellationRequest>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.withdrawEntitlementCancellationRequest(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.withdrawEntitlementCancellationRequestWithHttpInfo(rsp)));
            }));
    }

    /**
     * Withdraw an entitlement cancellation request.
     * withdraw entitlement cancellation request
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data Withdraw request body
     */
    public withdrawEntitlementCancellationRequest(orgId: string, entitlementId: string, data: EntitlementCancellationRequestWithdraw, _options?: ConfigurationOptions): Observable<OrmEntitlementCancellationRequest> {
        return this.withdrawEntitlementCancellationRequestWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<OrmEntitlementCancellationRequest>) => apiResponse.data));
    }

}

import { FundingApiRequestFactory, FundingApiResponseProcessor} from "../apis/FundingApi";
export class ObservableFundingApi {
    private requestFactory: FundingApiRequestFactory;
    private responseProcessor: FundingApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: FundingApiRequestFactory,
        responseProcessor?: FundingApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new FundingApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new FundingApiResponseProcessor();
    }

    /**
     * Attach a supporting file to an unsent draft saved by CreateFundingApplicationDraft, sending the file inline: its text in contentText (a CSV) or its bytes base64-encoded in contentBase64 (any other file), never both. Suger stores it as the console\'s upload does and adds it to the draft\'s FileDetails; SubmitFundingApplication then sends it to AWS with the request. A POC request needs its AWS pricing calculator: attach the calculator\'s CSV or PDF export as documentType \"Proof of Cost\", or instead put the calculator.aws share link in BenefitApplicationDetails.AwsCalculatorUrls through CreateFundingApplicationDraft. An MDF request needs its supporting documents, e.g. documentType \"Marketing Plan\". fileName takes letters, digits, \'.\', \'_\' and \'-\' and an extension AWS accepts (csv, pdf, doc, docx, xlsx, pptx, png, jpg, jpeg, svg); a file of the same name replaces the earlier one; at most 10 MB. The answer is the draft, with each file named but never its URL, and `errors` listing what is still missing (empty when it is ready to submit). An application that is not an unsent draft answers 409, an unknown id 404, and a bad file 400 with the field `errors`.
     * attach a file to a funding application draft
     * @param orgId Organization ID
     * @param fundingApplicationId Funding Application ID
     * @param data The file, inline
     */
    public attachFundingApplicationFileWithHttpInfo(orgId: string, fundingApplicationId: string, data: AttachFundingApplicationFileRequest, _options?: ConfigurationOptions): Observable<HttpInfo<FundingApplicationDraftResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.attachFundingApplicationFile(orgId, fundingApplicationId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.attachFundingApplicationFileWithHttpInfo(rsp)));
            }));
    }

    /**
     * Attach a supporting file to an unsent draft saved by CreateFundingApplicationDraft, sending the file inline: its text in contentText (a CSV) or its bytes base64-encoded in contentBase64 (any other file), never both. Suger stores it as the console\'s upload does and adds it to the draft\'s FileDetails; SubmitFundingApplication then sends it to AWS with the request. A POC request needs its AWS pricing calculator: attach the calculator\'s CSV or PDF export as documentType \"Proof of Cost\", or instead put the calculator.aws share link in BenefitApplicationDetails.AwsCalculatorUrls through CreateFundingApplicationDraft. An MDF request needs its supporting documents, e.g. documentType \"Marketing Plan\". fileName takes letters, digits, \'.\', \'_\' and \'-\' and an extension AWS accepts (csv, pdf, doc, docx, xlsx, pptx, png, jpg, jpeg, svg); a file of the same name replaces the earlier one; at most 10 MB. The answer is the draft, with each file named but never its URL, and `errors` listing what is still missing (empty when it is ready to submit). An application that is not an unsent draft answers 409, an unknown id 404, and a bad file 400 with the field `errors`.
     * attach a file to a funding application draft
     * @param orgId Organization ID
     * @param fundingApplicationId Funding Application ID
     * @param data The file, inline
     */
    public attachFundingApplicationFile(orgId: string, fundingApplicationId: string, data: AttachFundingApplicationFileRequest, _options?: ConfigurationOptions): Observable<FundingApplicationDraftResponse> {
        return this.attachFundingApplicationFileWithHttpInfo(orgId, fundingApplicationId, data, _options).pipe(map((apiResponse: HttpInfo<FundingApplicationDraftResponse>) => apiResponse.data));
    }

    /**
     * Create an AWS funding application and send it to AWS Partner Central in the same call, or resubmit an existing one. This is the one-step path, for callers whose approval happens before the call; to stage a request for a person to review first, use CreateFundingApplicationDraft and then SubmitFundingApplication. The body is a funding application with `partner` AWS, the AWS benefit application in `info.awsBenefitApplication` (check it with ValidateFundingApplicationPayload first) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. Without an `id` it creates a new application. With the `id` of an existing one it resubmits it: use this when AWS asked for changes (status ACTION_REQUIRED) or the submission did not complete (status CREATE_FAILED with AWS status PENDING_SUBMISSION), sending the whole application back with the fields corrected. The response is the started submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). When the organization has the Salesforce funding approval process on, a new application whose `approvalInfo.approvalStatus` is not Approved is held as DRAFT for an approver, and Declined always holds it as DRAFT; the response is then null. Content that fails validation answers 400 with the reasons in `message`, and each field to fix, with its reason, in `info` (a list of `{field, message}`).
     * create funding application
     * @param orgId Organization ID
     * @param data The funding application to create or resubmit
     */
    public createFundingApplicationWithHttpInfo(orgId: string, data: OrmFundingApplication, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionDetails>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createFundingApplication(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createFundingApplicationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create an AWS funding application and send it to AWS Partner Central in the same call, or resubmit an existing one. This is the one-step path, for callers whose approval happens before the call; to stage a request for a person to review first, use CreateFundingApplicationDraft and then SubmitFundingApplication. The body is a funding application with `partner` AWS, the AWS benefit application in `info.awsBenefitApplication` (check it with ValidateFundingApplicationPayload first) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. Without an `id` it creates a new application. With the `id` of an existing one it resubmits it: use this when AWS asked for changes (status ACTION_REQUIRED) or the submission did not complete (status CREATE_FAILED with AWS status PENDING_SUBMISSION), sending the whole application back with the fields corrected. The response is the started submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). When the organization has the Salesforce funding approval process on, a new application whose `approvalInfo.approvalStatus` is not Approved is held as DRAFT for an approver, and Declined always holds it as DRAFT; the response is then null. Content that fails validation answers 400 with the reasons in `message`, and each field to fix, with its reason, in `info` (a list of `{field, message}`).
     * create funding application
     * @param orgId Organization ID
     * @param data The funding application to create or resubmit
     */
    public createFundingApplication(orgId: string, data: OrmFundingApplication, _options?: ConfigurationOptions): Observable<OperationExecutionDetails> {
        return this.createFundingApplicationWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionDetails>) => apiResponse.data));
    }

    /**
     * Save an AWS funding application as a draft for a person to review. The draft is not sent to AWS Partner Central: it is stored with status DRAFT and approval status Submitted, whatever approvalInfo the body carries, and SubmitFundingApplication is the call that sends it. Fields still missing or invalid do not block the save; the response lists them in `errors` (empty when the draft is ready to submit), so fill them and call this again with the draft\'s `id` to update the same draft. The body is a funding application: put the AWS benefit application in `info.awsBenefitApplication` (the `fundingApplication` object that PreviewFundingApplicationFieldMapping returns has that shape) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. `info.awsBenefitApplication.BenefitId` names the program and is required; an unknown program is rejected with 400 and nothing is saved. Updating an application that is not an unsent draft returns 409; an `id` that names no application returns 404.
     * save a funding application draft
     * @param orgId Organization ID
     * @param data The funding application to save as a draft
     */
    public createFundingApplicationDraftWithHttpInfo(orgId: string, data: OrmFundingApplication, _options?: ConfigurationOptions): Observable<HttpInfo<FundingApplicationDraftResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createFundingApplicationDraft(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createFundingApplicationDraftWithHttpInfo(rsp)));
            }));
    }

    /**
     * Save an AWS funding application as a draft for a person to review. The draft is not sent to AWS Partner Central: it is stored with status DRAFT and approval status Submitted, whatever approvalInfo the body carries, and SubmitFundingApplication is the call that sends it. Fields still missing or invalid do not block the save; the response lists them in `errors` (empty when the draft is ready to submit), so fill them and call this again with the draft\'s `id` to update the same draft. The body is a funding application: put the AWS benefit application in `info.awsBenefitApplication` (the `fundingApplication` object that PreviewFundingApplicationFieldMapping returns has that shape) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. `info.awsBenefitApplication.BenefitId` names the program and is required; an unknown program is rejected with 400 and nothing is saved. Updating an application that is not an unsent draft returns 409; an `id` that names no application returns 404.
     * save a funding application draft
     * @param orgId Organization ID
     * @param data The funding application to save as a draft
     */
    public createFundingApplicationDraft(orgId: string, data: OrmFundingApplication, _options?: ConfigurationOptions): Observable<FundingApplicationDraftResponse> {
        return this.createFundingApplicationDraftWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<FundingApplicationDraftResponse>) => apiResponse.data));
    }

    /**
     * Get one AWS funding application by its Suger id, with the fields ListFundingApplications describes: `status`, `approvalInfo`, `externalId`, the CRM links, `errorMessages` from failed submissions, and `info.awsBenefitApplication` with the program, AWS\'s status and stage, and the program details.
     * get funding application
     * @param orgId Organization ID
     * @param fundingApplicationId Funding Application ID
     */
    public getFundingApplicationWithHttpInfo(orgId: string, fundingApplicationId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OrmFundingApplication>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getFundingApplication(orgId, fundingApplicationId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getFundingApplicationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get one AWS funding application by its Suger id, with the fields ListFundingApplications describes: `status`, `approvalInfo`, `externalId`, the CRM links, `errorMessages` from failed submissions, and `info.awsBenefitApplication` with the program, AWS\'s status and stage, and the program details.
     * get funding application
     * @param orgId Organization ID
     * @param fundingApplicationId Funding Application ID
     */
    public getFundingApplication(orgId: string, fundingApplicationId: string, _options?: ConfigurationOptions): Observable<OrmFundingApplication> {
        return this.getFundingApplicationWithHttpInfo(orgId, fundingApplicationId, _options).pipe(map((apiResponse: HttpInfo<OrmFundingApplication>) => apiResponse.data));
    }

    /**
     * List the organization\'s AWS funding applications: requests for funding programs such as MDF, POC, MAP, MPOPP:Grow and MPOPP:Activate, whether filed from the Suger console, Salesforce or HubSpot, or saved as drafts with CreateFundingApplicationDraft. Deleted applications are excluded; results are paginated. Each application carries `status` (DRAFT, PENDING_CREATE, CREATE_FAILED, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, REJECTED or CANCELLED), `approvalInfo`, `externalId` (the AWS benefit application id, empty until it reaches AWS Partner Central), `salesforceOpportunityId`, `hubspotDealId`, and `info.awsBenefitApplication` with the program\'s `BenefitId`, AWS\'s own `Status` and `Stage`, the program details and `AssociatedResources` (the ACE opportunity it is filed for). To check whether a request already exists for an opportunity before drafting one, filter on that opportunity, e.g. `q=(ilike info.awsBenefitApplication.AssociatedResources \"O1234567\")`; `q=(= status \"DRAFT\")` lists the drafts.
     * list funding applications
     * @param orgId Organization ID
     * @param [pageSize] Page size (default 10, max 100)
     * @param [pageNumber] Page number (default 1)
     * @param [qs] Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * @param [q] Filter expression in the format specified by qs param
     * @param [ss] Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;)
     * @param [s] Sort expression in the format specified by ss param
     */
    public listFundingApplicationsWithHttpInfo(orgId: string, pageSize?: number, pageNumber?: number, qs?: string, q?: string, ss?: string, s?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseOrmFundingApplication>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listFundingApplications(orgId, pageSize, pageNumber, qs, q, ss, s, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listFundingApplicationsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List the organization\'s AWS funding applications: requests for funding programs such as MDF, POC, MAP, MPOPP:Grow and MPOPP:Activate, whether filed from the Suger console, Salesforce or HubSpot, or saved as drafts with CreateFundingApplicationDraft. Deleted applications are excluded; results are paginated. Each application carries `status` (DRAFT, PENDING_CREATE, CREATE_FAILED, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, REJECTED or CANCELLED), `approvalInfo`, `externalId` (the AWS benefit application id, empty until it reaches AWS Partner Central), `salesforceOpportunityId`, `hubspotDealId`, and `info.awsBenefitApplication` with the program\'s `BenefitId`, AWS\'s own `Status` and `Stage`, the program details and `AssociatedResources` (the ACE opportunity it is filed for). To check whether a request already exists for an opportunity before drafting one, filter on that opportunity, e.g. `q=(ilike info.awsBenefitApplication.AssociatedResources \"O1234567\")`; `q=(= status \"DRAFT\")` lists the drafts.
     * list funding applications
     * @param orgId Organization ID
     * @param [pageSize] Page size (default 10, max 100)
     * @param [pageNumber] Page number (default 1)
     * @param [qs] Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * @param [q] Filter expression in the format specified by qs param
     * @param [ss] Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;)
     * @param [s] Sort expression in the format specified by ss param
     */
    public listFundingApplications(orgId: string, pageSize?: number, pageNumber?: number, qs?: string, q?: string, ss?: string, s?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseOrmFundingApplication> {
        return this.listFundingApplicationsWithHttpInfo(orgId, pageSize, pageNumber, qs, q, ss, s, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseOrmFundingApplication>) => apiResponse.data));
    }

    /**
     * List the AWS benefit wallets this organization holds — the funding AWS has set aside for it, and how much of each is left. One entry per wallet, with its program (MDF, POC, MAP, ISVWMP, MPOPP:Grow, MPOPP:Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF), status, currency, start and expiry, and the amounts its fulfillment type carries: a consumable allocation reports allocated, utilized and remaining, a credit allocation reports allocated and issued, and a disbursement reports what was paid out. Per-application drawdowns — cash claims and credit issued against a funding application — draw on a wallet already listed and are not returned; access-type (non-monetary) allocations are not listed either. Read the fulfillmentType field to know which amounts apply. Narrow with the program parameter, to one program or to a family: MPOPP covers both MPOPP programs and PIF both PIF programs. These are balances, not approvals: spending a benefit against a deal is a separate funding application.
     * list the organization\'s funding benefits
     * @param orgId Organization ID
     * @param [program] Filter by funding program (e.g. MAP, POC, MPOPP:Grow) or by family (MPOPP, PIF), case-insensitive
     */
    public listFundingBenefitsWithHttpInfo(orgId: string, program?: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<FundingBenefit>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listFundingBenefits(orgId, program, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listFundingBenefitsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List the AWS benefit wallets this organization holds — the funding AWS has set aside for it, and how much of each is left. One entry per wallet, with its program (MDF, POC, MAP, ISVWMP, MPOPP:Grow, MPOPP:Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF), status, currency, start and expiry, and the amounts its fulfillment type carries: a consumable allocation reports allocated, utilized and remaining, a credit allocation reports allocated and issued, and a disbursement reports what was paid out. Per-application drawdowns — cash claims and credit issued against a funding application — draw on a wallet already listed and are not returned; access-type (non-monetary) allocations are not listed either. Read the fulfillmentType field to know which amounts apply. Narrow with the program parameter, to one program or to a family: MPOPP covers both MPOPP programs and PIF both PIF programs. These are balances, not approvals: spending a benefit against a deal is a separate funding application.
     * list the organization\'s funding benefits
     * @param orgId Organization ID
     * @param [program] Filter by funding program (e.g. MAP, POC, MPOPP:Grow) or by family (MPOPP, PIF), case-insensitive
     */
    public listFundingBenefits(orgId: string, program?: string, _options?: ConfigurationOptions): Observable<Array<FundingBenefit>> {
        return this.listFundingBenefitsWithHttpInfo(orgId, program, _options).pipe(map((apiResponse: HttpInfo<Array<FundingBenefit>>) => apiResponse.data));
    }

    /**
     * Prefill an AWS benefit application from one CRM opportunity, using the field mapping the organization configured in the Suger console for that program. Pass the Salesforce opportunity id or HubSpot deal id in `crmOpportunityID`, and in `contextKey` the CRM (`crmPartner`: SALESFORCE or HUBSPOT), `cloudPartner` AWS, and the `programType` (MDF, POC, MAP, Misc for ISV Workload Migration, MPOPP Grow, MPOPP Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF) and `fundingType` (CASH or CREDITS) of a configured mapping; with no mapping configured for that combination it answers 404. When the opportunity is linked to an approved AWS co-sell referral, the referral\'s ACE opportunity id is filled in too. Nothing is saved: pass `result.fundingApplication` as `info.awsBenefitApplication` to CreateFundingApplicationDraft. `result.mappingErrors` lists fields the mapping could not fill, and `result.warnings` notes such as a missing linked referral.
     * preview funding application field mapping
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public previewFundingApplicationFieldMappingWithHttpInfo(orgId: string, data: StructsFundingApplicationFieldMappingPreviewRequest, _options?: ConfigurationOptions): Observable<HttpInfo<StructsFundingApplicationFieldMappingPreviewResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.previewFundingApplicationFieldMapping(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.previewFundingApplicationFieldMappingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Prefill an AWS benefit application from one CRM opportunity, using the field mapping the organization configured in the Suger console for that program. Pass the Salesforce opportunity id or HubSpot deal id in `crmOpportunityID`, and in `contextKey` the CRM (`crmPartner`: SALESFORCE or HUBSPOT), `cloudPartner` AWS, and the `programType` (MDF, POC, MAP, Misc for ISV Workload Migration, MPOPP Grow, MPOPP Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF) and `fundingType` (CASH or CREDITS) of a configured mapping; with no mapping configured for that combination it answers 404. When the opportunity is linked to an approved AWS co-sell referral, the referral\'s ACE opportunity id is filled in too. Nothing is saved: pass `result.fundingApplication` as `info.awsBenefitApplication` to CreateFundingApplicationDraft. `result.mappingErrors` lists fields the mapping could not fill, and `result.warnings` notes such as a missing linked referral.
     * preview funding application field mapping
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public previewFundingApplicationFieldMapping(orgId: string, data: StructsFundingApplicationFieldMappingPreviewRequest, _options?: ConfigurationOptions): Observable<StructsFundingApplicationFieldMappingPreviewResponse> {
        return this.previewFundingApplicationFieldMappingWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<StructsFundingApplicationFieldMappingPreviewResponse>) => apiResponse.data));
    }

    /**
     * Send a draft saved by CreateFundingApplicationDraft to AWS Partner Central. Call it only after a person has approved the draft: it records the approval (approval status Approved), moves the application to PENDING_CREATE and starts the submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). The draft is validated again first; while fields are missing it answers 400 with the field `errors` and the draft stays as it was. An application that is not an unsent draft, is already on AWS Partner Central, or was declined by an approver answers 409, as does a second submit of the same draft.
     * submit a funding application draft to AWS
     * @param orgId Organization ID
     * @param fundingApplicationId Funding Application ID
     */
    public submitFundingApplicationWithHttpInfo(orgId: string, fundingApplicationId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionDetails>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.submitFundingApplication(orgId, fundingApplicationId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.submitFundingApplicationWithHttpInfo(rsp)));
            }));
    }

    /**
     * Send a draft saved by CreateFundingApplicationDraft to AWS Partner Central. Call it only after a person has approved the draft: it records the approval (approval status Approved), moves the application to PENDING_CREATE and starts the submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). The draft is validated again first; while fields are missing it answers 400 with the field `errors` and the draft stays as it was. An application that is not an unsent draft, is already on AWS Partner Central, or was declined by an approver answers 409, as does a second submit of the same draft.
     * submit a funding application draft to AWS
     * @param orgId Organization ID
     * @param fundingApplicationId Funding Application ID
     */
    public submitFundingApplication(orgId: string, fundingApplicationId: string, _options?: ConfigurationOptions): Observable<OperationExecutionDetails> {
        return this.submitFundingApplicationWithHttpInfo(orgId, fundingApplicationId, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionDetails>) => apiResponse.data));
    }

    /**
     * Check an AWS benefit application against the rules AWS Partner Central applies on submission, without saving or sending anything. Put the benefit application (the shape of a funding application\'s `info.awsBenefitApplication`, or the `fundingApplication` object PreviewFundingApplicationFieldMapping returns) in the body\'s `fundingApplication`. The response lists each field AWS would reject, with the reason, in `errors`; an empty list means it is ready to submit.
     * validate funding application payload
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public validateFundingApplicationPayloadWithHttpInfo(orgId: string, data: StructsValidateFundingApplicationRequest, _options?: ConfigurationOptions): Observable<HttpInfo<StructsValidateFundingApplicationResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.validateFundingApplicationPayload(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.validateFundingApplicationPayloadWithHttpInfo(rsp)));
            }));
    }

    /**
     * Check an AWS benefit application against the rules AWS Partner Central applies on submission, without saving or sending anything. Put the benefit application (the shape of a funding application\'s `info.awsBenefitApplication`, or the `fundingApplication` object PreviewFundingApplicationFieldMapping returns) in the body\'s `fundingApplication`. The response lists each field AWS would reject, with the reason, in `errors`; an empty list means it is ready to submit.
     * validate funding application payload
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public validateFundingApplicationPayload(orgId: string, data: StructsValidateFundingApplicationRequest, _options?: ConfigurationOptions): Observable<StructsValidateFundingApplicationResponse> {
        return this.validateFundingApplicationPayloadWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<StructsValidateFundingApplicationResponse>) => apiResponse.data));
    }

}

import { IntegrationApiRequestFactory, IntegrationApiResponseProcessor} from "../apis/IntegrationApi";
export class ObservableIntegrationApi {
    private requestFactory: IntegrationApiRequestFactory;
    private responseProcessor: IntegrationApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: IntegrationApiRequestFactory,
        responseProcessor?: IntegrationApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new IntegrationApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new IntegrationApiResponseProcessor();
    }

    /**
     * Returns progress details (processed / total / failed counts) for a CRM enrichment run scoped to the given record type.
     * Get CRM enrichment progress
     * @param orgId Organization ID
     * @param partner Partner (SALESFORCE or HUBSPOT)
     * @param service Service (CRM)
     * @param recordType CRM record type (e.g. Opportunity, Account)
     */
    public getEnrichmentProgressWithHttpInfo(orgId: string, partner: string, service: string, recordType: string, _options?: ConfigurationOptions): Observable<HttpInfo<HandlerGetEnrichmentProgressResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getEnrichmentProgress(orgId, partner, service, recordType, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getEnrichmentProgressWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns progress details (processed / total / failed counts) for a CRM enrichment run scoped to the given record type.
     * Get CRM enrichment progress
     * @param orgId Organization ID
     * @param partner Partner (SALESFORCE or HUBSPOT)
     * @param service Service (CRM)
     * @param recordType CRM record type (e.g. Opportunity, Account)
     */
    public getEnrichmentProgress(orgId: string, partner: string, service: string, recordType: string, _options?: ConfigurationOptions): Observable<HandlerGetEnrichmentProgressResponse> {
        return this.getEnrichmentProgressWithHttpInfo(orgId, partner, service, recordType, _options).pipe(map((apiResponse: HttpInfo<HandlerGetEnrichmentProgressResponse>) => apiResponse.data));
    }

    /**
     * Validates a SOQL (Salesforce) or Search API (HubSpot) query by executing it and returning the matched record count.
     * Validate CRM enrichment query
     * @param orgId Organization ID
     * @param partner Partner (SALESFORCE or HUBSPOT)
     * @param service Service (CRM)
     * @param request Query validation request
     */
    public validateEnrichmentQueryWithHttpInfo(orgId: string, partner: string, service: string, request: HandlerValidateQueryRequest, _options?: ConfigurationOptions): Observable<HttpInfo<HandlerValidateQueryResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.validateEnrichmentQuery(orgId, partner, service, request, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.validateEnrichmentQueryWithHttpInfo(rsp)));
            }));
    }

    /**
     * Validates a SOQL (Salesforce) or Search API (HubSpot) query by executing it and returning the matched record count.
     * Validate CRM enrichment query
     * @param orgId Organization ID
     * @param partner Partner (SALESFORCE or HUBSPOT)
     * @param service Service (CRM)
     * @param request Query validation request
     */
    public validateEnrichmentQuery(orgId: string, partner: string, service: string, request: HandlerValidateQueryRequest, _options?: ConfigurationOptions): Observable<HandlerValidateQueryResponse> {
        return this.validateEnrichmentQueryWithHttpInfo(orgId, partner, service, request, _options).pipe(map((apiResponse: HttpInfo<HandlerValidateQueryResponse>) => apiResponse.data));
    }

}

import { MeteringApiRequestFactory, MeteringApiResponseProcessor} from "../apis/MeteringApi";
export class ObservableMeteringApi {
    private requestFactory: MeteringApiRequestFactory;
    private responseProcessor: MeteringApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: MeteringApiRequestFactory,
        responseProcessor?: MeteringApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new MeteringApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new MeteringApiResponseProcessor();
    }

    /**
     * Aggregate usageRecordGroups by date and dimension key.
     * aggregate usageRecordGroups
     * @param orgId Organization ID
     * @param partner Cloud Partner
     * @param granularity Granularity
     * @param startDate Start date (UTC) in YYYY-MM-DD format
     * @param endDate End date (UTC) in YYYY-MM-DD format
     */
    public aggregateUsageRecordGroupsWithHttpInfo(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'ALIBABA' | 'STRIPE' | 'AWS_CHINA' | 'ORACLE', granularity: 'day' | 'month', startDate: string, endDate: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<UsageRecordAggregated>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.aggregateUsageRecordGroups(orgId, partner, granularity, startDate, endDate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.aggregateUsageRecordGroupsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Aggregate usageRecordGroups by date and dimension key.
     * aggregate usageRecordGroups
     * @param orgId Organization ID
     * @param partner Cloud Partner
     * @param granularity Granularity
     * @param startDate Start date (UTC) in YYYY-MM-DD format
     * @param endDate End date (UTC) in YYYY-MM-DD format
     */
    public aggregateUsageRecordGroups(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'ALIBABA' | 'STRIPE' | 'AWS_CHINA' | 'ORACLE', granularity: 'day' | 'month', startDate: string, endDate: string, _options?: ConfigurationOptions): Observable<Array<UsageRecordAggregated>> {
        return this.aggregateUsageRecordGroupsWithHttpInfo(orgId, partner, granularity, startDate, endDate, _options).pipe(map((apiResponse: HttpInfo<Array<UsageRecordAggregated>>) => apiResponse.data));
    }

    /**
     * Aggregate usageRecordReports by date and dimension key.
     * aggregate usageRecordReports
     * @param orgId Organization ID
     * @param partner Cloud Partner
     * @param granularity Granularity
     * @param startDate Start date (UTC) in YYYY-MM-DD format
     * @param endDate End date (UTC) in YYYY-MM-DD format
     */
    public aggregateUsageRecordReportsWithHttpInfo(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'ALIBABA' | 'STRIPE' | 'AWS_CHINA' | 'ORACLE', granularity: 'day' | 'month', startDate: string, endDate: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<UsageRecordAggregated>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.aggregateUsageRecordReports(orgId, partner, granularity, startDate, endDate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.aggregateUsageRecordReportsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Aggregate usageRecordReports by date and dimension key.
     * aggregate usageRecordReports
     * @param orgId Organization ID
     * @param partner Cloud Partner
     * @param granularity Granularity
     * @param startDate Start date (UTC) in YYYY-MM-DD format
     * @param endDate End date (UTC) in YYYY-MM-DD format
     */
    public aggregateUsageRecordReports(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'ALIBABA' | 'STRIPE' | 'AWS_CHINA' | 'ORACLE', granularity: 'day' | 'month', startDate: string, endDate: string, _options?: ConfigurationOptions): Observable<Array<UsageRecordAggregated>> {
        return this.aggregateUsageRecordReportsWithHttpInfo(orgId, partner, granularity, startDate, endDate, _options).pipe(map((apiResponse: HttpInfo<Array<UsageRecordAggregated>>) => apiResponse.data));
    }

    /**
     * Batch report new usage record groups.
     * batch report usageRecordGroups
     * @param orgId Organization ID
     * @param usageRecordGroups Array of new usage record groups to report
     */
    public batchReportUsageRecordGroupsWithHttpInfo(orgId: string, usageRecordGroups: Array<NewUsageRecordGroup>, _options?: ConfigurationOptions): Observable<HttpInfo<Array<MeteringUsageRecordGroup>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.batchReportUsageRecordGroups(orgId, usageRecordGroups, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.batchReportUsageRecordGroupsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Batch report new usage record groups.
     * batch report usageRecordGroups
     * @param orgId Organization ID
     * @param usageRecordGroups Array of new usage record groups to report
     */
    public batchReportUsageRecordGroups(orgId: string, usageRecordGroups: Array<NewUsageRecordGroup>, _options?: ConfigurationOptions): Observable<Array<MeteringUsageRecordGroup>> {
        return this.batchReportUsageRecordGroupsWithHttpInfo(orgId, usageRecordGroups, _options).pipe(map((apiResponse: HttpInfo<Array<MeteringUsageRecordGroup>>) => apiResponse.data));
    }

    /**
     * Provide a batch of usage record groups and validate each individual usage record group one by one.
     * batch validate usageRecordGroups
     * @param orgId Organization ID
     * @param data Array of usage record groups to be validated
     */
    public batchValidateUsageRecordGroupsWithHttpInfo(orgId: string, data: Array<NewUsageRecordGroup>, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.batchValidateUsageRecordGroups(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.batchValidateUsageRecordGroupsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Provide a batch of usage record groups and validate each individual usage record group one by one.
     * batch validate usageRecordGroups
     * @param orgId Organization ID
     * @param data Array of usage record groups to be validated
     */
    public batchValidateUsageRecordGroups(orgId: string, data: Array<NewUsageRecordGroup>, _options?: ConfigurationOptions): Observable<string> {
        return this.batchValidateUsageRecordGroupsWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Create a new billable metric for the given organization.
     * create billable metric
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public createBillableMetricWithHttpInfo(orgId: string, data: BillableMetric, _options?: ConfigurationOptions): Observable<HttpInfo<BillableMetric>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createBillableMetric(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createBillableMetricWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new billable metric for the given organization.
     * create billable metric
     * @param orgId Organization ID
     * @param data RequestBody
     */
    public createBillableMetric(orgId: string, data: BillableMetric, _options?: ConfigurationOptions): Observable<BillableMetric> {
        return this.createBillableMetricWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<BillableMetric>) => apiResponse.data));
    }

    /**
     * delete the UsageRecordGroup for the given organization and usageRecordGroup ID. Only usageRecordGroup with status \"CREATED\" or \"INVALID\" can be deleted.
     * delete usageRecordGroup
     * @param orgId Organization ID
     * @param usageRecordGroupId UsageRecordGroup ID
     * @param [creationDate] UsageRecordGroup\&#39;s creation date (UTC) in YYYY-MM-DD format
     */
    public deleteUsageRecordGroupWithHttpInfo(orgId: string, usageRecordGroupId: string, creationDate?: string, _options?: ConfigurationOptions): Observable<HttpInfo<MeteringUsageRecordGroup>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteUsageRecordGroup(orgId, usageRecordGroupId, creationDate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteUsageRecordGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * delete the UsageRecordGroup for the given organization and usageRecordGroup ID. Only usageRecordGroup with status \"CREATED\" or \"INVALID\" can be deleted.
     * delete usageRecordGroup
     * @param orgId Organization ID
     * @param usageRecordGroupId UsageRecordGroup ID
     * @param [creationDate] UsageRecordGroup\&#39;s creation date (UTC) in YYYY-MM-DD format
     */
    public deleteUsageRecordGroup(orgId: string, usageRecordGroupId: string, creationDate?: string, _options?: ConfigurationOptions): Observable<MeteringUsageRecordGroup> {
        return this.deleteUsageRecordGroupWithHttpInfo(orgId, usageRecordGroupId, creationDate, _options).pipe(map((apiResponse: HttpInfo<MeteringUsageRecordGroup>) => apiResponse.data));
    }

    /**
     * Get the billable metric for the given organization and billable metric ID.
     * get billable metric
     * @param orgId Organization ID
     * @param billableMetricId Billable Metric ID
     */
    public getBillableMetricWithHttpInfo(orgId: string, billableMetricId: string, _options?: ConfigurationOptions): Observable<HttpInfo<BillableMetric>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getBillableMetric(orgId, billableMetricId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getBillableMetricWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the billable metric for the given organization and billable metric ID.
     * get billable metric
     * @param orgId Organization ID
     * @param billableMetricId Billable Metric ID
     */
    public getBillableMetric(orgId: string, billableMetricId: string, _options?: ConfigurationOptions): Observable<BillableMetric> {
        return this.getBillableMetricWithHttpInfo(orgId, billableMetricId, _options).pipe(map((apiResponse: HttpInfo<BillableMetric>) => apiResponse.data));
    }

    /**
     * Get the usage metering config info of the given organization.
     * get usage metering config info
     * @param orgId Organization ID
     */
    public getUsageMeteringConfigInfoWithHttpInfo(orgId: string, _options?: ConfigurationOptions): Observable<HttpInfo<UsageMeteringConfigInfo>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getUsageMeteringConfigInfo(orgId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getUsageMeteringConfigInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the usage metering config info of the given organization.
     * get usage metering config info
     * @param orgId Organization ID
     */
    public getUsageMeteringConfigInfo(orgId: string, _options?: ConfigurationOptions): Observable<UsageMeteringConfigInfo> {
        return this.getUsageMeteringConfigInfoWithHttpInfo(orgId, _options).pipe(map((apiResponse: HttpInfo<UsageMeteringConfigInfo>) => apiResponse.data));
    }

    /**
     * list billable metrics for the given organization.
     * list billable metrics
     * @param orgId Organization ID
     * @param [status] Status of the billable metric
     */
    public listBillableMetricsWithHttpInfo(orgId: string, status?: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<BillableMetric>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listBillableMetrics(orgId, status, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listBillableMetricsWithHttpInfo(rsp)));
            }));
    }

    /**
     * list billable metrics for the given organization.
     * list billable metrics
     * @param orgId Organization ID
     * @param [status] Status of the billable metric
     */
    public listBillableMetrics(orgId: string, status?: string, _options?: ConfigurationOptions): Observable<Array<BillableMetric>> {
        return this.listBillableMetricsWithHttpInfo(orgId, status, _options).pipe(map((apiResponse: HttpInfo<Array<BillableMetric>>) => apiResponse.data));
    }

    /**
     * List UsageRecordGroups by the given organization, partner, product, entitlement or buyer. Only provide one or none of the optional query parameters: partner, productId, entitlementId & buyerId .
     * list usageRecordGroups
     * @param orgId Organization ID
     * @param [partner] Cloud Partner
     * @param [buyerId] filter by buyer ID, default no filter by buyerId if not provided
     * @param [entitlementId] filter by entitlement ID, default no filter by entitlementId if not provided
     * @param [status] The status of the usage record group, default no filter by status if not provided
     * @param [source] The source of the usage record group, default no filter by source if not provided
     * @param [ids] comma-separated search terms, at most 20; case-insensitive substring match on the usage record group ID or its external invoice ID (Metronome, Orb, Stripe, Chargebee, ERP) or Lago subscription ID
     * @param [metaInfo] metaInfo filter
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listUsageRecordGroupsWithHttpInfo(orgId: string, partner?: 'AWS' | 'AZURE' | 'GCP' | 'ORACLE', buyerId?: string, entitlementId?: string, status?: 'CREATED' | 'DELETED' | 'INVALID' | 'REPORTED' | 'REPORT_PENDING' | 'REPORT_FAILED' | 'SUBMITTED' | 'REJECTED', source?: '' | 'API' | 'CHARGEBEE' | 'INTERNAL' | 'LAGO' | 'METRONOME' | 'ORB' | 'STRIPE', ids?: string, metaInfo?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListUsageRecordGroupsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listUsageRecordGroups(orgId, partner, buyerId, entitlementId, status, source, ids, metaInfo, startDate, endDate, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listUsageRecordGroupsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List UsageRecordGroups by the given organization, partner, product, entitlement or buyer. Only provide one or none of the optional query parameters: partner, productId, entitlementId & buyerId .
     * list usageRecordGroups
     * @param orgId Organization ID
     * @param [partner] Cloud Partner
     * @param [buyerId] filter by buyer ID, default no filter by buyerId if not provided
     * @param [entitlementId] filter by entitlement ID, default no filter by entitlementId if not provided
     * @param [status] The status of the usage record group, default no filter by status if not provided
     * @param [source] The source of the usage record group, default no filter by source if not provided
     * @param [ids] comma-separated search terms, at most 20; case-insensitive substring match on the usage record group ID or its external invoice ID (Metronome, Orb, Stripe, Chargebee, ERP) or Lago subscription ID
     * @param [metaInfo] metaInfo filter
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listUsageRecordGroups(orgId: string, partner?: 'AWS' | 'AZURE' | 'GCP' | 'ORACLE', buyerId?: string, entitlementId?: string, status?: 'CREATED' | 'DELETED' | 'INVALID' | 'REPORTED' | 'REPORT_PENDING' | 'REPORT_FAILED' | 'SUBMITTED' | 'REJECTED', source?: '' | 'API' | 'CHARGEBEE' | 'INTERNAL' | 'LAGO' | 'METRONOME' | 'ORB' | 'STRIPE', ids?: string, metaInfo?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListUsageRecordGroupsResponse> {
        return this.listUsageRecordGroupsWithHttpInfo(orgId, partner, buyerId, entitlementId, status, source, ids, metaInfo, startDate, endDate, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListUsageRecordGroupsResponse>) => apiResponse.data));
    }

    /**
     * List usageRecordReports under the given organization, partner, entitlement or buyer, within the given time range and pagination.
     * list usageRecordReports
     * @param orgId Organization ID
     * @param [partner] Cloud Partner
     * @param [buyerId] buyer ID
     * @param [entitlementId] entitlement ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listUsageRecordReportsWithHttpInfo(orgId: string, partner?: 'AWS' | 'AZURE' | 'GCP' | 'ORACLE', buyerId?: string, entitlementId?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListUsageRecordReportsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listUsageRecordReports(orgId, partner, buyerId, entitlementId, startDate, endDate, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listUsageRecordReportsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List usageRecordReports under the given organization, partner, entitlement or buyer, within the given time range and pagination.
     * list usageRecordReports
     * @param orgId Organization ID
     * @param [partner] Cloud Partner
     * @param [buyerId] buyer ID
     * @param [entitlementId] entitlement ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listUsageRecordReports(orgId: string, partner?: 'AWS' | 'AZURE' | 'GCP' | 'ORACLE', buyerId?: string, entitlementId?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListUsageRecordReportsResponse> {
        return this.listUsageRecordReportsWithHttpInfo(orgId, partner, buyerId, entitlementId, startDate, endDate, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListUsageRecordReportsResponse>) => apiResponse.data));
    }

    /**
     * Provide the ID in the request body CreateUsageRecordGroupParams so the report can be deduplicated. A report whose ID was already reported for the same entitlement in the last 15 days returns error code 409.
     * report usageRecordGroup
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public reportUsageRecordGroupWithHttpInfo(orgId: string, entitlementId: string, data: CreateUsageRecordGroupParams, _options?: ConfigurationOptions): Observable<HttpInfo<MeteringUsageRecordGroup>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.reportUsageRecordGroup(orgId, entitlementId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.reportUsageRecordGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Provide the ID in the request body CreateUsageRecordGroupParams so the report can be deduplicated. A report whose ID was already reported for the same entitlement in the last 15 days returns error code 409.
     * report usageRecordGroup
     * @param orgId Organization ID
     * @param entitlementId Entitlement ID
     * @param data RequestBody
     */
    public reportUsageRecordGroup(orgId: string, entitlementId: string, data: CreateUsageRecordGroupParams, _options?: ConfigurationOptions): Observable<MeteringUsageRecordGroup> {
        return this.reportUsageRecordGroupWithHttpInfo(orgId, entitlementId, data, _options).pipe(map((apiResponse: HttpInfo<MeteringUsageRecordGroup>) => apiResponse.data));
    }

    /**
     * Retry the given UsageRecordGroup by setting from status \"REPORT_FAILED\" to \"CREATED\", and it will be ready for the next hourly report. Only usageRecordGroup with status \"REPORT_FAILED\" that the next hourly report can still pick up (created in the last 13 days 22 hours, or 4 hours for Snowflake) can be retried. For an older one, report the usage again with a new usageRecordGroup ID.
     * retry usageRecordGroup
     * @param orgId Organization ID
     * @param usageRecordGroupId UsageRecordGroup ID
     * @param [creationDate] UsageRecordGroup\&#39;s creation date (UTC) in YYYY-MM-DD format
     */
    public retryUsageRecordGroupWithHttpInfo(orgId: string, usageRecordGroupId: string, creationDate?: string, _options?: ConfigurationOptions): Observable<HttpInfo<MeteringUsageRecordGroup>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.retryUsageRecordGroup(orgId, usageRecordGroupId, creationDate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.retryUsageRecordGroupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retry the given UsageRecordGroup by setting from status \"REPORT_FAILED\" to \"CREATED\", and it will be ready for the next hourly report. Only usageRecordGroup with status \"REPORT_FAILED\" that the next hourly report can still pick up (created in the last 13 days 22 hours, or 4 hours for Snowflake) can be retried. For an older one, report the usage again with a new usageRecordGroup ID.
     * retry usageRecordGroup
     * @param orgId Organization ID
     * @param usageRecordGroupId UsageRecordGroup ID
     * @param [creationDate] UsageRecordGroup\&#39;s creation date (UTC) in YYYY-MM-DD format
     */
    public retryUsageRecordGroup(orgId: string, usageRecordGroupId: string, creationDate?: string, _options?: ConfigurationOptions): Observable<MeteringUsageRecordGroup> {
        return this.retryUsageRecordGroupWithHttpInfo(orgId, usageRecordGroupId, creationDate, _options).pipe(map((apiResponse: HttpInfo<MeteringUsageRecordGroup>) => apiResponse.data));
    }

    /**
     * Update the name, description and status of the billable metric for the given organization.
     * update billable metric
     * @param orgId Organization ID
     * @param billableMetricId Billable Metric ID
     * @param data RequestBody
     */
    public updateBillableMetricWithHttpInfo(orgId: string, billableMetricId: string, data: UpdateBillableMetricParams, _options?: ConfigurationOptions): Observable<HttpInfo<BillableMetric>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateBillableMetric(orgId, billableMetricId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateBillableMetricWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the name, description and status of the billable metric for the given organization.
     * update billable metric
     * @param orgId Organization ID
     * @param billableMetricId Billable Metric ID
     * @param data RequestBody
     */
    public updateBillableMetric(orgId: string, billableMetricId: string, data: UpdateBillableMetricParams, _options?: ConfigurationOptions): Observable<BillableMetric> {
        return this.updateBillableMetricWithHttpInfo(orgId, billableMetricId, data, _options).pipe(map((apiResponse: HttpInfo<BillableMetric>) => apiResponse.data));
    }

    /**
     * Update the usage metering config info of the given organization.
     * update usage metering config info
     * @param orgId Organization ID
     * @param data The usage metering config info to be updated
     */
    public updateUsageMeteringConfigInfoWithHttpInfo(orgId: string, data: UsageMeteringConfigInfo, _options?: ConfigurationOptions): Observable<HttpInfo<UsageMeteringConfigInfo>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateUsageMeteringConfigInfo(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateUsageMeteringConfigInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the usage metering config info of the given organization.
     * update usage metering config info
     * @param orgId Organization ID
     * @param data The usage metering config info to be updated
     */
    public updateUsageMeteringConfigInfo(orgId: string, data: UsageMeteringConfigInfo, _options?: ConfigurationOptions): Observable<UsageMeteringConfigInfo> {
        return this.updateUsageMeteringConfigInfoWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<UsageMeteringConfigInfo>) => apiResponse.data));
    }

}

import { NotificationApiRequestFactory, NotificationApiResponseProcessor} from "../apis/NotificationApi";
export class ObservableNotificationApi {
    private requestFactory: NotificationApiRequestFactory;
    private responseProcessor: NotificationApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: NotificationApiRequestFactory,
        responseProcessor?: NotificationApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new NotificationApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new NotificationApiResponseProcessor();
    }

    /**
     * Get the notification config info of the given organization.
     * get notification config info
     * @param orgId Organization ID
     */
    public getNotificationConfigInfoWithHttpInfo(orgId: string, _options?: ConfigurationOptions): Observable<HttpInfo<NotificationConfigInfo>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getNotificationConfigInfo(orgId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getNotificationConfigInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the notification config info of the given organization.
     * get notification config info
     * @param orgId Organization ID
     */
    public getNotificationConfigInfo(orgId: string, _options?: ConfigurationOptions): Observable<NotificationConfigInfo> {
        return this.getNotificationConfigInfoWithHttpInfo(orgId, _options).pipe(map((apiResponse: HttpInfo<NotificationConfigInfo>) => apiResponse.data));
    }

    /**
     * Get the notification message of the organization & notification message ID.
     * get notification message
     * @param orgId Organization ID
     * @param notificationMessageId Notification Message ID
     */
    public getNotificationMessageWithHttpInfo(orgId: string, notificationMessageId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OrmNotificationMessage>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getNotificationMessage(orgId, notificationMessageId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getNotificationMessageWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the notification message of the organization & notification message ID.
     * get notification message
     * @param orgId Organization ID
     * @param notificationMessageId Notification Message ID
     */
    public getNotificationMessage(orgId: string, notificationMessageId: string, _options?: ConfigurationOptions): Observable<OrmNotificationMessage> {
        return this.getNotificationMessageWithHttpInfo(orgId, notificationMessageId, _options).pipe(map((apiResponse: HttpInfo<OrmNotificationMessage>) => apiResponse.data));
    }

    /**
     * List the notification events of the given organization with pagination and optional filters.
     * list notification events
     * @param orgId Organization ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     * @param [priorities] Filter by priorities, separated by comma. Valid values are: LOW, MEDIUM, HIGH, CRITICAL. Omitted or empty means HIGH and CRITICAL only, so LOW events are returned only when LOW is listed explicitly.
     * @param [entityType] Filter by entity type, case-insensitive, such as OFFER, ENTITLEMENT, PRODUCT or INTEGRATION. Applies to the total count as well as the page. Omitted or empty means every entity type.
     * @param [action] Filter by event action, case-insensitive, such as ACCEPT, CREATE or NEW_CLIENT_SIGNUP. Applies to the total count as well as the page. Omitted or empty means every action.
     * @param [message] Filter by event message containing the specified string, case-insensitive.
     */
    public listNotificationEventsWithHttpInfo(orgId: string, startDate?: string, endDate?: string, limit?: number, offset?: number, priorities?: string, entityType?: string, action?: string, message?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ListNotificationEventsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listNotificationEvents(orgId, startDate, endDate, limit, offset, priorities, entityType, action, message, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listNotificationEventsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List the notification events of the given organization with pagination and optional filters.
     * list notification events
     * @param orgId Organization ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     * @param [priorities] Filter by priorities, separated by comma. Valid values are: LOW, MEDIUM, HIGH, CRITICAL. Omitted or empty means HIGH and CRITICAL only, so LOW events are returned only when LOW is listed explicitly.
     * @param [entityType] Filter by entity type, case-insensitive, such as OFFER, ENTITLEMENT, PRODUCT or INTEGRATION. Applies to the total count as well as the page. Omitted or empty means every entity type.
     * @param [action] Filter by event action, case-insensitive, such as ACCEPT, CREATE or NEW_CLIENT_SIGNUP. Applies to the total count as well as the page. Omitted or empty means every action.
     * @param [message] Filter by event message containing the specified string, case-insensitive.
     */
    public listNotificationEvents(orgId: string, startDate?: string, endDate?: string, limit?: number, offset?: number, priorities?: string, entityType?: string, action?: string, message?: string, _options?: ConfigurationOptions): Observable<ListNotificationEventsResponse> {
        return this.listNotificationEventsWithHttpInfo(orgId, startDate, endDate, limit, offset, priorities, entityType, action, message, _options).pipe(map((apiResponse: HttpInfo<ListNotificationEventsResponse>) => apiResponse.data));
    }

    /**
     * List the notification events of the given organization and entity with pagination.
     * list notification events by entity
     * @param orgId Organization ID
     * @param entityType Entity type, valid values are: PRODUCT, OFFER, ENTITLEMENT, INTEGRATION etc.
     * @param entityId Entity ID
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listNotificationEventsByEntityWithHttpInfo(orgId: string, entityType: string, entityId: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListNotificationEventsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listNotificationEventsByEntity(orgId, entityType, entityId, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listNotificationEventsByEntityWithHttpInfo(rsp)));
            }));
    }

    /**
     * List the notification events of the given organization and entity with pagination.
     * list notification events by entity
     * @param orgId Organization ID
     * @param entityType Entity type, valid values are: PRODUCT, OFFER, ENTITLEMENT, INTEGRATION etc.
     * @param entityId Entity ID
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listNotificationEventsByEntity(orgId: string, entityType: string, entityId: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListNotificationEventsResponse> {
        return this.listNotificationEventsByEntityWithHttpInfo(orgId, entityType, entityId, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListNotificationEventsResponse>) => apiResponse.data));
    }

    /**
     * List or search the notification messages of the given organization with pagination.
     * list notification messages
     * @param orgId Organization ID
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [keyword] Keyword to search in subject/content
     * @param [offset] List pagination offset, default 0
     */
    public listNotificationMessagesWithHttpInfo(orgId: string, limit?: number, keyword?: string, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListNotificationMessagesResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listNotificationMessages(orgId, limit, keyword, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listNotificationMessagesWithHttpInfo(rsp)));
            }));
    }

    /**
     * List or search the notification messages of the given organization with pagination.
     * list notification messages
     * @param orgId Organization ID
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [keyword] Keyword to search in subject/content
     * @param [offset] List pagination offset, default 0
     */
    public listNotificationMessages(orgId: string, limit?: number, keyword?: string, offset?: number, _options?: ConfigurationOptions): Observable<ListNotificationMessagesResponse> {
        return this.listNotificationMessagesWithHttpInfo(orgId, limit, keyword, offset, _options).pipe(map((apiResponse: HttpInfo<ListNotificationMessagesResponse>) => apiResponse.data));
    }

    /**
     * Replace the notification config info of the given organization with the request body: fields left out of the body are cleared, so send back the whole object from GetNotificationConfigInfo with your changes. Read-only fields (the option lists and allEmailNotificationScopes) and fields that Suger manages are ignored. A key in emailNotificationScopeEventConfigs that is not a known scope, or an invalid per-scope config, returns 400; retired scopes are dropped silently.
     * update notification config info
     * @param orgId Organization ID
     * @param body Notification config info
     */
    public updateNotificationConfigInfoWithHttpInfo(orgId: string, body: NotificationConfigInfo, _options?: ConfigurationOptions): Observable<HttpInfo<NotificationConfigInfo>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateNotificationConfigInfo(orgId, body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateNotificationConfigInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Replace the notification config info of the given organization with the request body: fields left out of the body are cleared, so send back the whole object from GetNotificationConfigInfo with your changes. Read-only fields (the option lists and allEmailNotificationScopes) and fields that Suger manages are ignored. A key in emailNotificationScopeEventConfigs that is not a known scope, or an invalid per-scope config, returns 400; retired scopes are dropped silently.
     * update notification config info
     * @param orgId Organization ID
     * @param body Notification config info
     */
    public updateNotificationConfigInfo(orgId: string, body: NotificationConfigInfo, _options?: ConfigurationOptions): Observable<NotificationConfigInfo> {
        return this.updateNotificationConfigInfoWithHttpInfo(orgId, body, _options).pipe(map((apiResponse: HttpInfo<NotificationConfigInfo>) => apiResponse.data));
    }

}

import { OfferApiRequestFactory, OfferApiResponseProcessor} from "../apis/OfferApi";
export class ObservableOfferApi {
    private requestFactory: OfferApiRequestFactory;
    private responseProcessor: OfferApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: OfferApiRequestFactory,
        responseProcessor?: OfferApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new OfferApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new OfferApiResponseProcessor();
    }

    /**
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"PENDING_CANCEL\", \"ACTIVE\" or \"USED\" is allowed to cancel.
     * cancel offer
     * @param orgId Organization ID
     * @param offerId Offer ID
     */
    public cancelOfferWithHttpInfo(orgId: string, offerId: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadOffer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.cancelOffer(orgId, offerId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.cancelOfferWithHttpInfo(rsp)));
            }));
    }

    /**
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"PENDING_CANCEL\", \"ACTIVE\" or \"USED\" is allowed to cancel.
     * cancel offer
     * @param orgId Organization ID
     * @param offerId Offer ID
     */
    public cancelOffer(orgId: string, offerId: string, _options?: ConfigurationOptions): Observable<WorkloadOffer> {
        return this.cancelOfferWithHttpInfo(orgId, offerId, _options).pipe(map((apiResponse: HttpInfo<WorkloadOffer>) => apiResponse.data));
    }

    /**
     * Create a private offer under the given organization.
     * create offer
     * @param orgId Organization ID
     * @param data Offer to create
     * @param [view] Response format: \&#39;id\&#39; or \&#39;full\&#39; (default: full). \&#39;id\&#39; returns an object holding only the created offer\&#39;s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product.
     */
    public createOfferWithHttpInfo(orgId: string, data: WorkloadOffer, view?: 'id' | 'full', _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadOffer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createOffer(orgId, data, view, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createOfferWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a private offer under the given organization.
     * create offer
     * @param orgId Organization ID
     * @param data Offer to create
     * @param [view] Response format: \&#39;id\&#39; or \&#39;full\&#39; (default: full). \&#39;id\&#39; returns an object holding only the created offer\&#39;s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product.
     */
    public createOffer(orgId: string, data: WorkloadOffer, view?: 'id' | 'full', _options?: ConfigurationOptions): Observable<WorkloadOffer> {
        return this.createOfferWithHttpInfo(orgId, data, view, _options).pipe(map((apiResponse: HttpInfo<WorkloadOffer>) => apiResponse.data));
    }

    /**
     * Create a new draft offer or update the existing draft offer. When updating draft offer, the offer.ID is required.
     * create or update draft offer
     * @param orgId Organization ID
     * @param data the draft offer to create
     * @param [contacts] How to merge offer.ContactIds with the existing offer\&#39;s contacts. REPLACE (default): the submitted list is the source of truth — contacts not in the body are dropped. UNION: merge the submitted contacts with what is already on the offer. Use UNION for partial updates that should not clobber contacts the user added separately.
     * @param [view] Response format: \&#39;id\&#39; or \&#39;full\&#39; (default: full). \&#39;id\&#39; returns an object holding only the saved draft offer\&#39;s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product.
     */
    public createOrUpdateDraftOfferWithHttpInfo(orgId: string, data: WorkloadOffer, contacts?: 'REPLACE' | 'UNION', view?: 'id' | 'full', _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadOffer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createOrUpdateDraftOffer(orgId, data, contacts, view, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createOrUpdateDraftOfferWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new draft offer or update the existing draft offer. When updating draft offer, the offer.ID is required.
     * create or update draft offer
     * @param orgId Organization ID
     * @param data the draft offer to create
     * @param [contacts] How to merge offer.ContactIds with the existing offer\&#39;s contacts. REPLACE (default): the submitted list is the source of truth — contacts not in the body are dropped. UNION: merge the submitted contacts with what is already on the offer. Use UNION for partial updates that should not clobber contacts the user added separately.
     * @param [view] Response format: \&#39;id\&#39; or \&#39;full\&#39; (default: full). \&#39;id\&#39; returns an object holding only the saved draft offer\&#39;s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product.
     */
    public createOrUpdateDraftOffer(orgId: string, data: WorkloadOffer, contacts?: 'REPLACE' | 'UNION', view?: 'id' | 'full', _options?: ConfigurationOptions): Observable<WorkloadOffer> {
        return this.createOrUpdateDraftOfferWithHttpInfo(orgId, data, contacts, view, _options).pipe(map((apiResponse: HttpInfo<WorkloadOffer>) => apiResponse.data));
    }

    /**
     * The offer is soft deleted (marked as DELETED status) in Suger service. Only the offer with status = \"DRAFT\", \"CREATE_FAILED\", \"EXPIRED\" or \"CANCELLED\" is allowed to be deleted.
     * delete offer
     * @param orgId Organization ID
     * @param offerId Offer ID
     */
    public deleteOfferWithHttpInfo(orgId: string, offerId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteOffer(orgId, offerId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteOfferWithHttpInfo(rsp)));
            }));
    }

    /**
     * The offer is soft deleted (marked as DELETED status) in Suger service. Only the offer with status = \"DRAFT\", \"CREATE_FAILED\", \"EXPIRED\" or \"CANCELLED\" is allowed to be deleted.
     * delete offer
     * @param orgId Organization ID
     * @param offerId Offer ID
     */
    public deleteOffer(orgId: string, offerId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.deleteOfferWithHttpInfo(orgId, offerId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"EXPIRED\", \"ACCEPTED\" or \"UPDATE_FAILED\" is allowed to extend expiry date.
     * extend offer expiry date
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param newExpiryDate new expiry date in YYYY-MM-DD format
     */
    public extendPrivateOfferExpiryDateWithHttpInfo(orgId: string, offerId: string, newExpiryDate: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadOffer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.extendPrivateOfferExpiryDate(orgId, offerId, newExpiryDate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.extendPrivateOfferExpiryDateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"EXPIRED\", \"ACCEPTED\" or \"UPDATE_FAILED\" is allowed to extend expiry date.
     * extend offer expiry date
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param newExpiryDate new expiry date in YYYY-MM-DD format
     */
    public extendPrivateOfferExpiryDate(orgId: string, offerId: string, newExpiryDate: string, _options?: ConfigurationOptions): Observable<WorkloadOffer> {
        return this.extendPrivateOfferExpiryDateWithHttpInfo(orgId, offerId, newExpiryDate, _options).pipe(map((apiResponse: HttpInfo<WorkloadOffer>) => apiResponse.data));
    }

    /**
     * Get the offer by the given offer ID.
     * get offer
     * @param orgId Organization ID
     * @param offerId Offer ID
     */
    public getOfferWithHttpInfo(orgId: string, offerId: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadOffer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getOffer(orgId, offerId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getOfferWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the offer by the given offer ID.
     * get offer
     * @param orgId Organization ID
     * @param offerId Offer ID
     */
    public getOffer(orgId: string, offerId: string, _options?: ConfigurationOptions): Observable<WorkloadOffer> {
        return this.getOfferWithHttpInfo(orgId, offerId, _options).pipe(map((apiResponse: HttpInfo<WorkloadOffer>) => apiResponse.data));
    }

    /**
     * Get the offer by the given offer external ID.
     * get offer by external ID
     * @param orgId Organization ID
     * @param offerExternalId Offer External ID
     */
    public getOfferByExternalIdWithHttpInfo(orgId: string, offerExternalId: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadOffer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getOfferByExternalId(orgId, offerExternalId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getOfferByExternalIdWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the offer by the given offer external ID.
     * get offer by external ID
     * @param orgId Organization ID
     * @param offerExternalId Offer External ID
     */
    public getOfferByExternalId(orgId: string, offerExternalId: string, _options?: ConfigurationOptions): Observable<WorkloadOffer> {
        return this.getOfferByExternalIdWithHttpInfo(orgId, offerExternalId, _options).pipe(map((apiResponse: HttpInfo<WorkloadOffer>) => apiResponse.data));
    }

    /**
     * Get the EULA file of the given offer ID.
     * get offer EULA
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param [format] response format in JSON or string
     */
    public getOfferEulaWithHttpInfo(orgId: string, offerId: string, format?: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getOfferEula(orgId, offerId, format, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getOfferEulaWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the EULA file of the given offer ID.
     * get offer EULA
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param [format] response format in JSON or string
     */
    public getOfferEula(orgId: string, offerId: string, format?: string, _options?: ConfigurationOptions): Observable<string> {
        return this.getOfferEulaWithHttpInfo(orgId, offerId, format, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Render the offer\'s current terms (parties, dates, pricing, payment terms, marketplace details) as a shareable PDF and return a download link. The EULA is not included. Available for every offer type and status, so a draft or pending offer can be reviewed by someone without a marketplace account. An unchanged offer\'s PDF is reused for up to 5 minutes.
     * get offer PDF
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param [format] response format in JSON or string
     */
    public getOfferPdfWithHttpInfo(orgId: string, offerId: string, format?: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getOfferPdf(orgId, offerId, format, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getOfferPdfWithHttpInfo(rsp)));
            }));
    }

    /**
     * Render the offer\'s current terms (parties, dates, pricing, payment terms, marketplace details) as a shareable PDF and return a download link. The EULA is not included. Available for every offer type and status, so a draft or pending offer can be reviewed by someone without a marketplace account. An unchanged offer\'s PDF is reused for up to 5 minutes.
     * get offer PDF
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param [format] response format in JSON or string
     */
    public getOfferPdf(orgId: string, offerId: string, format?: string, _options?: ConfigurationOptions): Observable<string> {
        return this.getOfferPdfWithHttpInfo(orgId, offerId, format, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Get the Reseller EULA file of the given offer ID. Answers a JSON object {\"resellerEulaUrl\": \"...\"} when format=JSON, and a bare URL string otherwise.
     * get offer reseller EULA
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param [format] response format in JSON or string
     */
    public getOfferResellerEulaWithHttpInfo(orgId: string, offerId: string, format?: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getOfferResellerEula(orgId, offerId, format, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getOfferResellerEulaWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the Reseller EULA file of the given offer ID. Answers a JSON object {\"resellerEulaUrl\": \"...\"} when format=JSON, and a bare URL string otherwise.
     * get offer reseller EULA
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param [format] response format in JSON or string
     */
    public getOfferResellerEula(orgId: string, offerId: string, format?: string, _options?: ConfigurationOptions): Observable<string> {
        return this.getOfferResellerEulaWithHttpInfo(orgId, offerId, format, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * List offers under the given organization with pagination and optional filter. NOTE: limit defaults to 1000 — always pass one. Use QueryOffers when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.
     * list offers
     * @param orgId Organization ID
     * @param [status] filter by offer status
     * @param [partner] filter by partner
     * @param [offerType] filter by offerType
     * @param [productId] filter by productId
     * @param [buyerId] filter by buyerId
     * @param [hubspotDealId] filter by hubspot Deal ID
     * @param [salesforceOpportunityId] filter by salesforce Opportunity ID
     * @param [dynamics365OpportunityId] filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces)
     * @param [contactId] filter by contactId
     * @param [channelType] filter by channelType (DIRECT, RESALE)
     * @param [pricingType] filter by pricingType (CONTRACT, CUD, FIXED_FEE, etc.)
     * @param [productType] filter by productType (AMI, SAAS, CONTAINER, etc.)
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listOffersWithHttpInfo(orgId: string, status?: string, partner?: string, offerType?: string, productId?: string, buyerId?: string, hubspotDealId?: string, salesforceOpportunityId?: string, dynamics365OpportunityId?: string, contactId?: string, channelType?: string, pricingType?: string, productType?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<Array<WorkloadOffer>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listOffers(orgId, status, partner, offerType, productId, buyerId, hubspotDealId, salesforceOpportunityId, dynamics365OpportunityId, contactId, channelType, pricingType, productType, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listOffersWithHttpInfo(rsp)));
            }));
    }

    /**
     * List offers under the given organization with pagination and optional filter. NOTE: limit defaults to 1000 — always pass one. Use QueryOffers when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.
     * list offers
     * @param orgId Organization ID
     * @param [status] filter by offer status
     * @param [partner] filter by partner
     * @param [offerType] filter by offerType
     * @param [productId] filter by productId
     * @param [buyerId] filter by buyerId
     * @param [hubspotDealId] filter by hubspot Deal ID
     * @param [salesforceOpportunityId] filter by salesforce Opportunity ID
     * @param [dynamics365OpportunityId] filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces)
     * @param [contactId] filter by contactId
     * @param [channelType] filter by channelType (DIRECT, RESALE)
     * @param [pricingType] filter by pricingType (CONTRACT, CUD, FIXED_FEE, etc.)
     * @param [productType] filter by productType (AMI, SAAS, CONTAINER, etc.)
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listOffers(orgId: string, status?: string, partner?: string, offerType?: string, productId?: string, buyerId?: string, hubspotDealId?: string, salesforceOpportunityId?: string, dynamics365OpportunityId?: string, contactId?: string, channelType?: string, pricingType?: string, productType?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<Array<WorkloadOffer>> {
        return this.listOffersWithHttpInfo(orgId, status, partner, offerType, productId, buyerId, hubspotDealId, salesforceOpportunityId, dynamics365OpportunityId, contactId, channelType, pricingType, productType, limit, offset, _options).pipe(map((apiResponse: HttpInfo<Array<WorkloadOffer>>) => apiResponse.data));
    }

    /**
     * Query offers with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query offers
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [fields] Comma-separated fields to return (e.g., \&#39;id,name,status\&#39;). Dot notation supported for JSONB paths (e.g., \&#39;info.awsResaleAuthorizationId\&#39;).
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;)
     * @param [search] Free-text substring search (case-insensitive, max 256 chars) over name, buyer name, product name, external_id, product_id, buyer_id, partner, service, offer_type, status, sub_status, currency, commit amount, expiry date, CRM opportunity/deal IDs, billing accounts, and AWS/Azure/GCP account IDs. Comma-separated terms are AND-combined (max 8 terms; more returns 400). Combines with q filters and s sort.
     */
    public queryOffersWithHttpInfo(orgId: string, pageSize?: number, pageNumber?: number, fields?: string, q?: string, s?: string, search?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseOrmWorkloadOffer>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.queryOffers(orgId, pageSize, pageNumber, fields, q, s, search, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.queryOffersWithHttpInfo(rsp)));
            }));
    }

    /**
     * Query offers with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query offers
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [fields] Comma-separated fields to return (e.g., \&#39;id,name,status\&#39;). Dot notation supported for JSONB paths (e.g., \&#39;info.awsResaleAuthorizationId\&#39;).
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;)
     * @param [search] Free-text substring search (case-insensitive, max 256 chars) over name, buyer name, product name, external_id, product_id, buyer_id, partner, service, offer_type, status, sub_status, currency, commit amount, expiry date, CRM opportunity/deal IDs, billing accounts, and AWS/Azure/GCP account IDs. Comma-separated terms are AND-combined (max 8 terms; more returns 400). Combines with q filters and s sort.
     */
    public queryOffers(orgId: string, pageSize?: number, pageNumber?: number, fields?: string, q?: string, s?: string, search?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseOrmWorkloadOffer> {
        return this.queryOffersWithHttpInfo(orgId, pageSize, pageNumber, fields, q, s, search, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseOrmWorkloadOffer>) => apiResponse.data));
    }

    /**
     * Send offer notifications to the given contact ids. If contactIDs is empty, send notifications to all contacts of the offer.
     * notify offer contacts
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param [contactIDs] List of Contact IDs, if emoty or nil, send notifications to all contacts of the offer
     */
    public sendOfferNotificationsWithHttpInfo(orgId: string, offerId: string, contactIDs?: Array<string>, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.sendOfferNotifications(orgId, offerId, contactIDs, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.sendOfferNotificationsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Send offer notifications to the given contact ids. If contactIDs is empty, send notifications to all contacts of the offer.
     * notify offer contacts
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param [contactIDs] List of Contact IDs, if emoty or nil, send notifications to all contacts of the offer
     */
    public sendOfferNotifications(orgId: string, offerId: string, contactIDs?: Array<string>, _options?: ConfigurationOptions): Observable<string> {
        return this.sendOfferNotificationsWithHttpInfo(orgId, offerId, contactIDs, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Sync the given offer from its partner. Such as AWS marketplace, Azure marketplace or GCP marketplace.
     * Sync Offer
     * @param orgId Organization ID
     * @param offerId Offer ID
     */
    public syncOfferWithHttpInfo(orgId: string, offerId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.syncOffer(orgId, offerId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.syncOfferWithHttpInfo(rsp)));
            }));
    }

    /**
     * Sync the given offer from its partner. Such as AWS marketplace, Azure marketplace or GCP marketplace.
     * Sync Offer
     * @param orgId Organization ID
     * @param offerId Offer ID
     */
    public syncOffer(orgId: string, offerId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.syncOfferWithHttpInfo(orgId, offerId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * Update the meta info of the given offer.
     * update offer meta info
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param data Offer meta info to update
     */
    public updateOfferMetaInfoWithHttpInfo(orgId: string, offerId: string, data: WorkloadMetaInfo, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadMetaInfo>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateOfferMetaInfo(orgId, offerId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateOfferMetaInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the meta info of the given offer.
     * update offer meta info
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param data Offer meta info to update
     */
    public updateOfferMetaInfo(orgId: string, offerId: string, data: WorkloadMetaInfo, _options?: ConfigurationOptions): Observable<WorkloadMetaInfo> {
        return this.updateOfferMetaInfoWithHttpInfo(orgId, offerId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadMetaInfo>) => apiResponse.data));
    }

    /**
     * Add new usage dimensions or update existing dimension rates (at negotiated rates) on a released AWS private offer. AWS validates whether modifying an existing dimension is permitted. A new dimension must already exist on the product\'s public offer.
     * Update offer pricing (unified format)
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param data the unified pricing changes
     */
    public updateOfferPriceWithHttpInfo(orgId: string, offerId: string, data: UpdateProductPriceRequest, _options?: ConfigurationOptions): Observable<HttpInfo<UpdateProductPriceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateOfferPrice(orgId, offerId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateOfferPriceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Add new usage dimensions or update existing dimension rates (at negotiated rates) on a released AWS private offer. AWS validates whether modifying an existing dimension is permitted. A new dimension must already exist on the product\'s public offer.
     * Update offer pricing (unified format)
     * @param orgId Organization ID
     * @param offerId Offer ID
     * @param data the unified pricing changes
     */
    public updateOfferPrice(orgId: string, offerId: string, data: UpdateProductPriceRequest, _options?: ConfigurationOptions): Observable<UpdateProductPriceResponse> {
        return this.updateOfferPriceWithHttpInfo(orgId, offerId, data, _options).pipe(map((apiResponse: HttpInfo<UpdateProductPriceResponse>) => apiResponse.data));
    }

}

import { OfferSetApiRequestFactory, OfferSetApiResponseProcessor} from "../apis/OfferSetApi";
export class ObservableOfferSetApi {
    private requestFactory: OfferSetApiRequestFactory;
    private responseProcessor: OfferSetApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: OfferSetApiRequestFactory,
        responseProcessor?: OfferSetApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new OfferSetApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new OfferSetApiResponseProcessor();
    }

    /**
     * Create an offer set: 2 to 15 private offers created together, at most one per product. All products must have the same partner, service and partner account, and on AWS every offer must list the same buyerAwsAccountIds. info.buyerNotes is required (at most 1000 bytes), metaInfo.internalNote is at most 1000 bytes, and each offer is validated as in CreateOffer and takes the offer set\'s expireTime. The offer set is saved as DRAFT with its offers; for AWS, creating and releasing it in AWS Marketplace then runs in the background. Returns the offer set with the created offers.
     * Create offer set
     * @param orgId Organization ID
     * @param data OfferSet to create
     */
    public createOfferSetWithHttpInfo(orgId: string, data: CreateOfferSetParams, _options?: ConfigurationOptions): Observable<HttpInfo<CreateOfferSetParams>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createOfferSet(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createOfferSetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create an offer set: 2 to 15 private offers created together, at most one per product. All products must have the same partner, service and partner account, and on AWS every offer must list the same buyerAwsAccountIds. info.buyerNotes is required (at most 1000 bytes), metaInfo.internalNote is at most 1000 bytes, and each offer is validated as in CreateOffer and takes the offer set\'s expireTime. The offer set is saved as DRAFT with its offers; for AWS, creating and releasing it in AWS Marketplace then runs in the background. Returns the offer set with the created offers.
     * Create offer set
     * @param orgId Organization ID
     * @param data OfferSet to create
     */
    public createOfferSet(orgId: string, data: CreateOfferSetParams, _options?: ConfigurationOptions): Observable<CreateOfferSetParams> {
        return this.createOfferSetWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<CreateOfferSetParams>) => apiResponse.data));
    }

    /**
     * Get the offer set by the given offer set ID, with its offers. An offer that cannot be read is left out of offers.
     * Get offer set
     * @param orgId Organization ID
     * @param offerSetId Offer Set ID
     */
    public getOfferSetWithHttpInfo(orgId: string, offerSetId: string, _options?: ConfigurationOptions): Observable<HttpInfo<CreateOfferSetParams>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getOfferSet(orgId, offerSetId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getOfferSetWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the offer set by the given offer set ID, with its offers. An offer that cannot be read is left out of offers.
     * Get offer set
     * @param orgId Organization ID
     * @param offerSetId Offer Set ID
     */
    public getOfferSet(orgId: string, offerSetId: string, _options?: ConfigurationOptions): Observable<CreateOfferSetParams> {
        return this.getOfferSetWithHttpInfo(orgId, offerSetId, _options).pipe(map((apiResponse: HttpInfo<CreateOfferSetParams>) => apiResponse.data));
    }

    /**
     * List offer sets under the given organization with filtering, sorting, and pagination using CRUD query language.
     * List offer sets
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., (&#x3D; status \&#39;ACTIVE\&#39;)); an unparsable filter returns 400, text after the first complete expression is ignored, and a filter on an unknown field returns 500
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;). Unless creation_time is one of them, creation_time descending is added as the last sort key.
     */
    public listOfferSetsWithHttpInfo(orgId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseOrmWorkloadOfferSet>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listOfferSets(orgId, pageSize, pageNumber, q, s, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listOfferSetsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List offer sets under the given organization with filtering, sorting, and pagination using CRUD query language.
     * List offer sets
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 1000)
     * @param [pageNumber] Page number (default 1)
     * @param [q] LISP-style filter expression (e.g., (&#x3D; status \&#39;ACTIVE\&#39;)); an unparsable filter returns 400, text after the first complete expression is ignored, and a filter on an unknown field returns 500
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;). Unless creation_time is one of them, creation_time descending is added as the last sort key.
     */
    public listOfferSets(orgId: string, pageSize?: number, pageNumber?: number, q?: string, s?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseOrmWorkloadOfferSet> {
        return this.listOfferSetsWithHttpInfo(orgId, pageSize, pageNumber, q, s, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseOrmWorkloadOfferSet>) => apiResponse.data));
    }

}

import { OperationApiRequestFactory, OperationApiResponseProcessor} from "../apis/OperationApi";
export class ObservableOperationApi {
    private requestFactory: OperationApiRequestFactory;
    private responseProcessor: OperationApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: OperationApiRequestFactory,
        responseProcessor?: OperationApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new OperationApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new OperationApiResponseProcessor();
    }

    /**
     * Get the details of a Temporal workflow operation by operation ID. Optionally include child workflow data.
     * get operation details
     * @param orgId Organization ID
     * @param operationId Temporal Workflow ID
     * @param [runId] Temporal run ID of the workflow
     * @param [hasChildren] Include data aggregated from all child workflows (1 level), default false
     * @param [includeErrorDetails] Return the failure reason of a Failed, Terminated, TimedOut or Canceled operation in message, default false
     */
    public getOperationV2WithHttpInfo(orgId: string, operationId: string, runId?: string, hasChildren?: boolean, includeErrorDetails?: boolean, _options?: ConfigurationOptions): Observable<HttpInfo<Operation>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getOperationV2(orgId, operationId, runId, hasChildren, includeErrorDetails, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getOperationV2WithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the details of a Temporal workflow operation by operation ID. Optionally include child workflow data.
     * get operation details
     * @param orgId Organization ID
     * @param operationId Temporal Workflow ID
     * @param [runId] Temporal run ID of the workflow
     * @param [hasChildren] Include data aggregated from all child workflows (1 level), default false
     * @param [includeErrorDetails] Return the failure reason of a Failed, Terminated, TimedOut or Canceled operation in message, default false
     */
    public getOperationV2(orgId: string, operationId: string, runId?: string, hasChildren?: boolean, includeErrorDetails?: boolean, _options?: ConfigurationOptions): Observable<Operation> {
        return this.getOperationV2WithHttpInfo(orgId, operationId, runId, hasChildren, includeErrorDetails, _options).pipe(map((apiResponse: HttpInfo<Operation>) => apiResponse.data));
    }

    /**
     * Get the history events for a Temporal workflow operation by operation ID.
     * get operation history events
     * @param orgId Organization ID
     * @param operationId Temporal Workflow ID
     */
    public listOperationHistoryV2WithHttpInfo(orgId: string, operationId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OperationEventsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listOperationHistoryV2(orgId, operationId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listOperationHistoryV2WithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the history events for a Temporal workflow operation by operation ID.
     * get operation history events
     * @param orgId Organization ID
     * @param operationId Temporal Workflow ID
     */
    public listOperationHistoryV2(orgId: string, operationId: string, _options?: ConfigurationOptions): Observable<OperationEventsResponse> {
        return this.listOperationHistoryV2WithHttpInfo(orgId, operationId, _options).pipe(map((apiResponse: HttpInfo<OperationEventsResponse>) => apiResponse.data));
    }

    /**
     * List or search workflow operations with filter expressions.
     * list operations with filters
     * @param orgId Organization ID
     * @param request Supports logical operators (and/or) and comparison operators (&#x3D;, !&#x3D;, in, not_in).
     */
    public listOperationsV2WithHttpInfo(orgId: string, request: ListOperationsV2Request, _options?: ConfigurationOptions): Observable<HttpInfo<ListOperationsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listOperationsV2(orgId, request, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listOperationsV2WithHttpInfo(rsp)));
            }));
    }

    /**
     * List or search workflow operations with filter expressions.
     * list operations with filters
     * @param orgId Organization ID
     * @param request Supports logical operators (and/or) and comparison operators (&#x3D;, !&#x3D;, in, not_in).
     */
    public listOperationsV2(orgId: string, request: ListOperationsV2Request, _options?: ConfigurationOptions): Observable<ListOperationsResponse> {
        return this.listOperationsV2WithHttpInfo(orgId, request, _options).pipe(map((apiResponse: HttpInfo<ListOperationsResponse>) => apiResponse.data));
    }

}

import { OrganizationApiRequestFactory, OrganizationApiResponseProcessor} from "../apis/OrganizationApi";
export class ObservableOrganizationApi {
    private requestFactory: OrganizationApiRequestFactory;
    private responseProcessor: OrganizationApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: OrganizationApiRequestFactory,
        responseProcessor?: OrganizationApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new OrganizationApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new OrganizationApiResponseProcessor();
    }

    /**
     * Returns the six-step Get Started checklist state (account, marketplace, crm, notification, readiness, goLive), derived live from the organization\'s actual configuration, plus per-check readiness detail with actionable reasons. Read-only. Use it to answer which onboarding step is incomplete and why. Distinct from VerifyIntegration, which actively re-verifies a single integration\'s credentials. Available for seller organizations; buyer, reseller and partner organizations receive 404.
     * Get the organization\'s Get Started onboarding status.
     * @param orgId Organization ID
     */
    public getOnboardingStatusWithHttpInfo(orgId: string, _options?: ConfigurationOptions): Observable<HttpInfo<OnboardingStatus>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getOnboardingStatus(orgId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getOnboardingStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the six-step Get Started checklist state (account, marketplace, crm, notification, readiness, goLive), derived live from the organization\'s actual configuration, plus per-check readiness detail with actionable reasons. Read-only. Use it to answer which onboarding step is incomplete and why. Distinct from VerifyIntegration, which actively re-verifies a single integration\'s credentials. Available for seller organizations; buyer, reseller and partner organizations receive 404.
     * Get the organization\'s Get Started onboarding status.
     * @param orgId Organization ID
     */
    public getOnboardingStatus(orgId: string, _options?: ConfigurationOptions): Observable<OnboardingStatus> {
        return this.getOnboardingStatusWithHttpInfo(orgId, _options).pipe(map((apiResponse: HttpInfo<OnboardingStatus>) => apiResponse.data));
    }

    /**
     * Customer-facing read endpoint returning the requesting organization\'s services snapshot — every catalog service with availability, enablement, the current-period quota usage, remaining/overage minutes, and the full Professional Services quota-period list. Access is gated by org-membership auth: the caller must be a member of {orgId}, and the endpoint returns data only for the caller\'s own organization.
     * Get the current organization\'s services and quotas
     * @param orgId Organization ID
     */
    public getOrganizationLicensesAndServicesWithHttpInfo(orgId: string, _options?: ConfigurationOptions): Observable<HttpInfo<GetOrganizationLicensesAndServicesResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getOrganizationLicensesAndServices(orgId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getOrganizationLicensesAndServicesWithHttpInfo(rsp)));
            }));
    }

    /**
     * Customer-facing read endpoint returning the requesting organization\'s services snapshot — every catalog service with availability, enablement, the current-period quota usage, remaining/overage minutes, and the full Professional Services quota-period list. Access is gated by org-membership auth: the caller must be a member of {orgId}, and the endpoint returns data only for the caller\'s own organization.
     * Get the current organization\'s services and quotas
     * @param orgId Organization ID
     */
    public getOrganizationLicensesAndServices(orgId: string, _options?: ConfigurationOptions): Observable<GetOrganizationLicensesAndServicesResponse> {
        return this.getOrganizationLicensesAndServicesWithHttpInfo(orgId, _options).pipe(map((apiResponse: HttpInfo<GetOrganizationLicensesAndServicesResponse>) => apiResponse.data));
    }

    /**
     * List all organizations (also known as accounts or tenants) that the authenticated caller has access to. Returns organization details including name, status, cloud marketplace partners, and settings. Use this to discover which organizations you can operate on before calling org-scoped APIs like ListProducts, ListOffers, or ListEntitlements. The caller can be a user (returns orgs the user is a member of) or an API client (returns orgs the API client is authorized for).
     * List organizations the current user or API client belongs to
     */
    public listOrganizationsWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<Array<ListOrganizationsByUserRow>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listOrganizations(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listOrganizationsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List all organizations (also known as accounts or tenants) that the authenticated caller has access to. Returns organization details including name, status, cloud marketplace partners, and settings. Use this to discover which organizations you can operate on before calling org-scoped APIs like ListProducts, ListOffers, or ListEntitlements. The caller can be a user (returns orgs the user is a member of) or an API client (returns orgs the API client is authorized for).
     * List organizations the current user or API client belongs to
     */
    public listOrganizations(_options?: ConfigurationOptions): Observable<Array<ListOrganizationsByUserRow>> {
        return this.listOrganizationsWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<Array<ListOrganizationsByUserRow>>) => apiResponse.data));
    }

    /**
     * List all users under the given organization. Each user includes id, firstName, lastName, email, userRole, and login/join times. Use this to find a user\'s ID from their email address.
     * List users by organization
     * @param orgId Organization ID
     */
    public listUsersByOrganizationWithHttpInfo(orgId: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<any>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listUsersByOrganization(orgId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listUsersByOrganizationWithHttpInfo(rsp)));
            }));
    }

    /**
     * List all users under the given organization. Each user includes id, firstName, lastName, email, userRole, and login/join times. Use this to find a user\'s ID from their email address.
     * List users by organization
     * @param orgId Organization ID
     */
    public listUsersByOrganization(orgId: string, _options?: ConfigurationOptions): Observable<Array<any>> {
        return this.listUsersByOrganizationWithHttpInfo(orgId, _options).pipe(map((apiResponse: HttpInfo<Array<any>>) => apiResponse.data));
    }

    /**
     * Updates the Get Started checklist intent for the organization. Only skippedSteps and dismissed are writable; omitted fields are left unchanged, and a body carrying any other field is rejected with 400.  skippedSteps is a FULL REPLACEMENT array, not a delta: whatever you send becomes the complete set of skipped steps, and omitting a step un-skips it. Build it from the skippedSteps array that GetOnboardingStatus returns — that field is the raw persisted intent, and rebuilding the array from the visible step states instead silently erases intent hidden behind steps that have since completed. Valid values are crm and notification.  The update is organization-scoped: any member\'s change applies to the whole organization, and there is no optimistic-concurrency check — the last write wins. Read with GetOnboardingStatus, modify, then write in one exchange; a copy held across another member\'s write is stale. Available for seller organizations; buyer, reseller and partner organizations receive 404.
     * Update the organization\'s onboarding intent (skip/dismiss).
     * @param orgId Organization ID
     * @param data Onboarding intent update
     */
    public updateOnboardingInfoWithHttpInfo(orgId: string, data: UpdateOnboardingInfoParams, _options?: ConfigurationOptions): Observable<HttpInfo<OnboardingInfo>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateOnboardingInfo(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateOnboardingInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates the Get Started checklist intent for the organization. Only skippedSteps and dismissed are writable; omitted fields are left unchanged, and a body carrying any other field is rejected with 400.  skippedSteps is a FULL REPLACEMENT array, not a delta: whatever you send becomes the complete set of skipped steps, and omitting a step un-skips it. Build it from the skippedSteps array that GetOnboardingStatus returns — that field is the raw persisted intent, and rebuilding the array from the visible step states instead silently erases intent hidden behind steps that have since completed. Valid values are crm and notification.  The update is organization-scoped: any member\'s change applies to the whole organization, and there is no optimistic-concurrency check — the last write wins. Read with GetOnboardingStatus, modify, then write in one exchange; a copy held across another member\'s write is stale. Available for seller organizations; buyer, reseller and partner organizations receive 404.
     * Update the organization\'s onboarding intent (skip/dismiss).
     * @param orgId Organization ID
     * @param data Onboarding intent update
     */
    public updateOnboardingInfo(orgId: string, data: UpdateOnboardingInfoParams, _options?: ConfigurationOptions): Observable<OnboardingInfo> {
        return this.updateOnboardingInfoWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<OnboardingInfo>) => apiResponse.data));
    }

}

import { ProductApiRequestFactory, ProductApiResponseProcessor} from "../apis/ProductApi";
export class ObservableProductApi {
    private requestFactory: ProductApiRequestFactory;
    private responseProcessor: ProductApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ProductApiRequestFactory,
        responseProcessor?: ProductApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ProductApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ProductApiResponseProcessor();
    }

    /**
     * Create a new draft product or update the existing draft product. When updating draft product, the product.ID is required. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.
     * create or update draft product
     * @param orgId Organization ID
     * @param data the draft product to create
     */
    public createOrUpdateDraftProductWithHttpInfo(orgId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadProduct>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createOrUpdateDraftProduct(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createOrUpdateDraftProductWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a new draft product or update the existing draft product. When updating draft product, the product.ID is required. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.
     * create or update draft product
     * @param orgId Organization ID
     * @param data the draft product to create
     */
    public createOrUpdateDraftProduct(orgId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<WorkloadProduct> {
        return this.createOrUpdateDraftProductWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadProduct>) => apiResponse.data));
    }

    /**
     * create a new product in the marketplace. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.
     * create product
     * @param orgId Organization ID
     * @param data the product to create
     */
    public createProductWithHttpInfo(orgId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadProduct>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createProduct(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createProductWithHttpInfo(rsp)));
            }));
    }

    /**
     * create a new product in the marketplace. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.
     * create product
     * @param orgId Organization ID
     * @param data the product to create
     */
    public createProduct(orgId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<WorkloadProduct> {
        return this.createProductWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadProduct>) => apiResponse.data));
    }

    /**
     * The product is soft deleted (marked as DELETED status) in Suger service. only the products with non PUBLIC status are allowed to be deleted.
     * delete product
     * @param orgId Organization ID
     * @param productId Product ID
     */
    public deleteProductWithHttpInfo(orgId: string, productId: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.deleteProduct(orgId, productId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.deleteProductWithHttpInfo(rsp)));
            }));
    }

    /**
     * The product is soft deleted (marked as DELETED status) in Suger service. only the products with non PUBLIC status are allowed to be deleted.
     * delete product
     * @param orgId Organization ID
     * @param productId Product ID
     */
    public deleteProduct(orgId: string, productId: string, _options?: ConfigurationOptions): Observable<string> {
        return this.deleteProductWithHttpInfo(orgId, productId, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

    /**
     * get product by product id
     * get product
     * @param orgId Organization ID
     * @param productId Product ID
     * @param [view] Response format: \&#39;lite\&#39; or \&#39;full\&#39; (default: full). \&#39;lite\&#39; drops Info.Dimensions, which can be several MB for an aggregator-shaped product (e.g. a bundle with thousands of GCP metering dimensions). It also skips the optional AWS publish lookup. Full Limited AWS SaaS responses enrich info.pendingSubmission using a 1-minute cache and a 30-second lookup deadline; lookup failures omit this optional metadata.
     */
    public getProductWithHttpInfo(orgId: string, productId: string, view?: string, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadProduct>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getProduct(orgId, productId, view, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getProductWithHttpInfo(rsp)));
            }));
    }

    /**
     * get product by product id
     * get product
     * @param orgId Organization ID
     * @param productId Product ID
     * @param [view] Response format: \&#39;lite\&#39; or \&#39;full\&#39; (default: full). \&#39;lite\&#39; drops Info.Dimensions, which can be several MB for an aggregator-shaped product (e.g. a bundle with thousands of GCP metering dimensions). It also skips the optional AWS publish lookup. Full Limited AWS SaaS responses enrich info.pendingSubmission using a 1-minute cache and a 30-second lookup deadline; lookup failures omit this optional metadata.
     */
    public getProduct(orgId: string, productId: string, view?: string, _options?: ConfigurationOptions): Observable<WorkloadProduct> {
        return this.getProductWithHttpInfo(orgId, productId, view, _options).pipe(map((apiResponse: HttpInfo<WorkloadProduct>) => apiResponse.data));
    }

    /**
     * list all metering dimensions of the given product
     * list metering dimensions of product
     * @param orgId Organization ID
     * @param productId Product ID
     */
    public listProductMeteringDimensionsWithHttpInfo(orgId: string, productId: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<MeteringDimension>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listProductMeteringDimensions(orgId, productId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listProductMeteringDimensionsWithHttpInfo(rsp)));
            }));
    }

    /**
     * list all metering dimensions of the given product
     * list metering dimensions of product
     * @param orgId Organization ID
     * @param productId Product ID
     */
    public listProductMeteringDimensions(orgId: string, productId: string, _options?: ConfigurationOptions): Observable<Array<MeteringDimension>> {
        return this.listProductMeteringDimensionsWithHttpInfo(orgId, productId, _options).pipe(map((apiResponse: HttpInfo<Array<MeteringDimension>>) => apiResponse.data));
    }

    /**
     * List products under the given organization. NOTE: limit defaults to 100 (max 1000) — always pass one, and a single call returns at most one page, never the whole catalogue. Use QueryProducts when you need to select fields, sort, or filter: this endpoint returns whole records in no particular order.
     * list products
     * @param orgId Organization ID
     * @param [partner] Filter by partner
     * @param [limit] List pagination size, default 100, max value is 1000
     * @param [offset] List pagination offset, default 0
     * @param [view] Response format: \&#39;lite\&#39; or \&#39;full\&#39; (default: full). \&#39;lite\&#39; excludes info/metaInfo fields.
     * @param [forCreateOffer] Enable product filtering for create offer purpose
     * @param [salesforceOpportunityId] Salesforce Opportunity ID for product filtering (used with forCreateOffer&#x3D;true)
     * @param [salesforceQuoteId] Salesforce Quote ID for product filtering (used with forCreateOffer&#x3D;true)
     * @param [hubspotDealId] HubSpot Deal ID for product filtering (used with forCreateOffer&#x3D;true)
     * @param [dynamics365OpportunityId] Microsoft Dynamics 365 Opportunity GUID for product filtering (used with forCreateOffer&#x3D;true)
     * @param [listProductFilterScript] Admin only, with forCreateOffer&#x3D;true: preview this unsaved List Products Filter script; the saved one is not used for this request. Preview does not fall back: a script that matches nothing returns [] and a script that throws or sets a non-string-array productIds returns 400 with the JavaScript error. The URL-encoded script must fit the 16 KB request-line-plus-headers limit.
     */
    public listProductsWithHttpInfo(orgId: string, partner?: 'AWS' | 'AZURE' | 'GCP' | 'STRIPE', limit?: number, offset?: number, view?: string, forCreateOffer?: boolean, salesforceOpportunityId?: string, salesforceQuoteId?: string, hubspotDealId?: string, dynamics365OpportunityId?: string, listProductFilterScript?: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<WorkloadProduct>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listProducts(orgId, partner, limit, offset, view, forCreateOffer, salesforceOpportunityId, salesforceQuoteId, hubspotDealId, dynamics365OpportunityId, listProductFilterScript, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listProductsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List products under the given organization. NOTE: limit defaults to 100 (max 1000) — always pass one, and a single call returns at most one page, never the whole catalogue. Use QueryProducts when you need to select fields, sort, or filter: this endpoint returns whole records in no particular order.
     * list products
     * @param orgId Organization ID
     * @param [partner] Filter by partner
     * @param [limit] List pagination size, default 100, max value is 1000
     * @param [offset] List pagination offset, default 0
     * @param [view] Response format: \&#39;lite\&#39; or \&#39;full\&#39; (default: full). \&#39;lite\&#39; excludes info/metaInfo fields.
     * @param [forCreateOffer] Enable product filtering for create offer purpose
     * @param [salesforceOpportunityId] Salesforce Opportunity ID for product filtering (used with forCreateOffer&#x3D;true)
     * @param [salesforceQuoteId] Salesforce Quote ID for product filtering (used with forCreateOffer&#x3D;true)
     * @param [hubspotDealId] HubSpot Deal ID for product filtering (used with forCreateOffer&#x3D;true)
     * @param [dynamics365OpportunityId] Microsoft Dynamics 365 Opportunity GUID for product filtering (used with forCreateOffer&#x3D;true)
     * @param [listProductFilterScript] Admin only, with forCreateOffer&#x3D;true: preview this unsaved List Products Filter script; the saved one is not used for this request. Preview does not fall back: a script that matches nothing returns [] and a script that throws or sets a non-string-array productIds returns 400 with the JavaScript error. The URL-encoded script must fit the 16 KB request-line-plus-headers limit.
     */
    public listProducts(orgId: string, partner?: 'AWS' | 'AZURE' | 'GCP' | 'STRIPE', limit?: number, offset?: number, view?: string, forCreateOffer?: boolean, salesforceOpportunityId?: string, salesforceQuoteId?: string, hubspotDealId?: string, dynamics365OpportunityId?: string, listProductFilterScript?: string, _options?: ConfigurationOptions): Observable<Array<WorkloadProduct>> {
        return this.listProductsWithHttpInfo(orgId, partner, limit, offset, view, forCreateOffer, salesforceOpportunityId, salesforceQuoteId, hubspotDealId, dynamics365OpportunityId, listProductFilterScript, _options).pipe(map((apiResponse: HttpInfo<Array<WorkloadProduct>>) => apiResponse.data));
    }

    /**
     * List all products under the given organization and cloud partner. Returns every matching product with every field and takes NO pagination. Use QueryProducts with q=(= partner \"AZURE\") and page_size — the partner filter is the only thing this endpoint adds, and q expresses it with a limit.
     * list products by partner
     * @param orgId Organization ID
     * @param partner Cloud Partner
     */
    public listProductsByPartnerWithHttpInfo(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP', _options?: ConfigurationOptions): Observable<HttpInfo<Array<WorkloadProduct>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listProductsByPartner(orgId, partner, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listProductsByPartnerWithHttpInfo(rsp)));
            }));
    }

    /**
     * List all products under the given organization and cloud partner. Returns every matching product with every field and takes NO pagination. Use QueryProducts with q=(= partner \"AZURE\") and page_size — the partner filter is the only thing this endpoint adds, and q expresses it with a limit.
     * list products by partner
     * @param orgId Organization ID
     * @param partner Cloud Partner
     */
    public listProductsByPartner(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP', _options?: ConfigurationOptions): Observable<Array<WorkloadProduct>> {
        return this.listProductsByPartnerWithHttpInfo(orgId, partner, _options).pipe(map((apiResponse: HttpInfo<Array<WorkloadProduct>>) => apiResponse.data));
    }

    /**
     * publish the given product to the public status in the marketplace
     * publish product
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the product to publish
     */
    public publishProductWithHttpInfo(orgId: string, productId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadProduct>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.publishProduct(orgId, productId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.publishProductWithHttpInfo(rsp)));
            }));
    }

    /**
     * publish the given product to the public status in the marketplace
     * publish product
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the product to publish
     */
    public publishProduct(orgId: string, productId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<WorkloadProduct> {
        return this.publishProductWithHttpInfo(orgId, productId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadProduct>) => apiResponse.data));
    }

    /**
     * Query products with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query products
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 200)
     * @param [pageNumber] Page number (default 1)
     * @param [fields] Comma-separated fields to return (e.g., \&#39;id,name,status\&#39;). Dot notation supported. Ignored when forCreateOffer&#x3D;true.
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; partner \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format
     * @param [forCreateOffer] When true, runs the per-org JS filter (FilterProductsForCreateOffer) on the page. fields&#x3D; is ignored at the DB-SELECT level so the JS sandbox sees complete records.
     * @param [salesforceOpportunityId] Forwarded to the JS sandbox as $salesforceOpportunityId. Only used when forCreateOffer&#x3D;true.
     * @param [salesforceQuoteId] Forwarded to the JS sandbox as $salesforceQuoteId. Only used when forCreateOffer&#x3D;true.
     * @param [hubspotDealId] Forwarded to the JS sandbox as $hubspotDealId. Only used when forCreateOffer&#x3D;true.
     * @param [dynamics365OpportunityId] Forwarded to the JS sandbox as $dynamics365OpportunityId (Dataverse opportunity GUID). Only used when forCreateOffer&#x3D;true.
     */
    public queryProductsWithHttpInfo(orgId: string, pageSize?: number, pageNumber?: number, fields?: string, q?: string, s?: string, forCreateOffer?: boolean, salesforceOpportunityId?: string, salesforceQuoteId?: string, hubspotDealId?: string, dynamics365OpportunityId?: string, _options?: ConfigurationOptions): Observable<HttpInfo<CrudListBaseResponseOrmProduct>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.queryProducts(orgId, pageSize, pageNumber, fields, q, s, forCreateOffer, salesforceOpportunityId, salesforceQuoteId, hubspotDealId, dynamics365OpportunityId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.queryProductsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Query products with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query products
     * @param orgId Organization ID
     * @param [pageSize] Number of items per page (default 10, max 200)
     * @param [pageNumber] Page number (default 1)
     * @param [fields] Comma-separated fields to return (e.g., \&#39;id,name,status\&#39;). Dot notation supported. Ignored when forCreateOffer&#x3D;true.
     * @param [q] LISP-style filter expression (e.g., \&#39;(&#x3D; partner \\
     * @param [s] Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format
     * @param [forCreateOffer] When true, runs the per-org JS filter (FilterProductsForCreateOffer) on the page. fields&#x3D; is ignored at the DB-SELECT level so the JS sandbox sees complete records.
     * @param [salesforceOpportunityId] Forwarded to the JS sandbox as $salesforceOpportunityId. Only used when forCreateOffer&#x3D;true.
     * @param [salesforceQuoteId] Forwarded to the JS sandbox as $salesforceQuoteId. Only used when forCreateOffer&#x3D;true.
     * @param [hubspotDealId] Forwarded to the JS sandbox as $hubspotDealId. Only used when forCreateOffer&#x3D;true.
     * @param [dynamics365OpportunityId] Forwarded to the JS sandbox as $dynamics365OpportunityId (Dataverse opportunity GUID). Only used when forCreateOffer&#x3D;true.
     */
    public queryProducts(orgId: string, pageSize?: number, pageNumber?: number, fields?: string, q?: string, s?: string, forCreateOffer?: boolean, salesforceOpportunityId?: string, salesforceQuoteId?: string, hubspotDealId?: string, dynamics365OpportunityId?: string, _options?: ConfigurationOptions): Observable<CrudListBaseResponseOrmProduct> {
        return this.queryProductsWithHttpInfo(orgId, pageSize, pageNumber, fields, q, s, forCreateOffer, salesforceOpportunityId, salesforceQuoteId, hubspotDealId, dynamics365OpportunityId, _options).pipe(map((apiResponse: HttpInfo<CrudListBaseResponseOrmProduct>) => apiResponse.data));
    }

    /**
     * update product info, no price update is allowed via this API.
     * update product
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the product to update
     */
    public updateProductWithHttpInfo(orgId: string, productId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadProduct>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateProduct(orgId, productId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateProductWithHttpInfo(rsp)));
            }));
    }

    /**
     * update product info, no price update is allowed via this API.
     * update product
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the product to update
     */
    public updateProduct(orgId: string, productId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<WorkloadProduct> {
        return this.updateProductWithHttpInfo(orgId, productId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadProduct>) => apiResponse.data));
    }

    /**
     * update the fulfillment url of the given product
     * update product fulfillment url
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data Update Product Params
     */
    public updateProductFulfillmentUrlWithHttpInfo(orgId: string, productId: string, data: UpdateProductParams, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadProduct>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateProductFulfillmentUrl(orgId, productId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateProductFulfillmentUrlWithHttpInfo(rsp)));
            }));
    }

    /**
     * update the fulfillment url of the given product
     * update product fulfillment url
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data Update Product Params
     */
    public updateProductFulfillmentUrl(orgId: string, productId: string, data: UpdateProductParams, _options?: ConfigurationOptions): Observable<WorkloadProduct> {
        return this.updateProductFulfillmentUrlWithHttpInfo(orgId, productId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadProduct>) => apiResponse.data));
    }

    /**
     * Update the meta info of the given product.
     * update product meta info
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data Product meta info to update
     */
    public updateProductMetaInfoWithHttpInfo(orgId: string, productId: string, data: WorkloadMetaInfo, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadMetaInfo>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateProductMetaInfo(orgId, productId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateProductMetaInfoWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update the meta info of the given product.
     * update product meta info
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data Product meta info to update
     */
    public updateProductMetaInfo(orgId: string, productId: string, data: WorkloadMetaInfo, _options?: ConfigurationOptions): Observable<WorkloadMetaInfo> {
        return this.updateProductMetaInfoWithHttpInfo(orgId, productId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadMetaInfo>) => apiResponse.data));
    }

    /**
     * Update AWS or Azure product pricing with one partner-agnostic request (plans[] with commits + dimensions). Azure auto-goes-live. Set skipProductUpdate (without plans) to leave the list price unchanged and instead re-apply each AWS private offer\'s stored discount to the current list price of the product\'s usage dimensions; offers priced with committed or upfront terms are not re-priced.
     * Update product pricing (unified format)
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the unified pricing changes
     */
    public updateProductPriceWithHttpInfo(orgId: string, productId: string, data: UpdateProductPriceRequest, _options?: ConfigurationOptions): Observable<HttpInfo<UpdateProductPriceResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateProductPrice(orgId, productId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateProductPriceWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update AWS or Azure product pricing with one partner-agnostic request (plans[] with commits + dimensions). Azure auto-goes-live. Set skipProductUpdate (without plans) to leave the list price unchanged and instead re-apply each AWS private offer\'s stored discount to the current list price of the product\'s usage dimensions; offers priced with committed or upfront terms are not re-priced.
     * Update product pricing (unified format)
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the unified pricing changes
     */
    public updateProductPrice(orgId: string, productId: string, data: UpdateProductPriceRequest, _options?: ConfigurationOptions): Observable<UpdateProductPriceResponse> {
        return this.updateProductPriceWithHttpInfo(orgId, productId, data, _options).pipe(map((apiResponse: HttpInfo<UpdateProductPriceResponse>) => apiResponse.data));
    }

    /**
     * update product pricing/terms info.
     * update product pricing
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the product with updated pricing
     */
    public updateProductPricingWithHttpInfo(orgId: string, productId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<HttpInfo<WorkloadProduct>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateProductPricing(orgId, productId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateProductPricingWithHttpInfo(rsp)));
            }));
    }

    /**
     * update product pricing/terms info.
     * update product pricing
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the product with updated pricing
     */
    public updateProductPricing(orgId: string, productId: string, data: WorkloadProduct, _options?: ConfigurationOptions): Observable<WorkloadProduct> {
        return this.updateProductPricingWithHttpInfo(orgId, productId, data, _options).pipe(map((apiResponse: HttpInfo<WorkloadProduct>) => apiResponse.data));
    }

    /**
     * Replace the buyer AWS accounts allowlisted to view and subscribe to a Limited-visibility AWS SaaS listing. buyerAwsAccountIds is required and is the complete allowlist: accounts not in it are removed, and an explicit empty array clears every account the seller added. Supported for AWS SaaS listings only, and only while the listing is still Limited. AWS keeps no allowlist for professional services listings, and AMI, container and machine-learning listings are not supported yet. The change is applied asynchronously; the product is marked PENDING_UPDATE and the workflow writes the terminal status.
     * update product allowlist
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the complete buyer allowlist
     */
    public updateProductTargetingWithHttpInfo(orgId: string, productId: string, data: UpdateProductTargetingRequest, _options?: ConfigurationOptions): Observable<HttpInfo<OperationExecutionDetails>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateProductTargeting(orgId, productId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateProductTargetingWithHttpInfo(rsp)));
            }));
    }

    /**
     * Replace the buyer AWS accounts allowlisted to view and subscribe to a Limited-visibility AWS SaaS listing. buyerAwsAccountIds is required and is the complete allowlist: accounts not in it are removed, and an explicit empty array clears every account the seller added. Supported for AWS SaaS listings only, and only while the listing is still Limited. AWS keeps no allowlist for professional services listings, and AMI, container and machine-learning listings are not supported yet. The change is applied asynchronously; the product is marked PENDING_UPDATE and the workflow writes the terminal status.
     * update product allowlist
     * @param orgId Organization ID
     * @param productId Product ID
     * @param data the complete buyer allowlist
     */
    public updateProductTargeting(orgId: string, productId: string, data: UpdateProductTargetingRequest, _options?: ConfigurationOptions): Observable<OperationExecutionDetails> {
        return this.updateProductTargetingWithHttpInfo(orgId, productId, data, _options).pipe(map((apiResponse: HttpInfo<OperationExecutionDetails>) => apiResponse.data));
    }

}

import { ReportApiRequestFactory, ReportApiResponseProcessor} from "../apis/ReportApi";
export class ObservableReportApi {
    private requestFactory: ReportApiRequestFactory;
    private responseProcessor: ReportApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ReportApiRequestFactory,
        responseProcessor?: ReportApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ReportApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ReportApiResponseProcessor();
    }

    /**
     * Get the revenue report of the given organization, product, entitlement, or buyer.
     * get revenue report
     * @param orgId Organization ID
     * @param data Get Revenue Report Params
     */
    public getRevenueReportWithHttpInfo(orgId: string, data: GetRevenueReportParams, _options?: ConfigurationOptions): Observable<HttpInfo<RevenueReport>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getRevenueReport(orgId, data, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getRevenueReportWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get the revenue report of the given organization, product, entitlement, or buyer.
     * get revenue report
     * @param orgId Organization ID
     * @param data Get Revenue Report Params
     */
    public getRevenueReport(orgId: string, data: GetRevenueReportParams, _options?: ConfigurationOptions): Observable<RevenueReport> {
        return this.getRevenueReportWithHttpInfo(orgId, data, _options).pipe(map((apiResponse: HttpInfo<RevenueReport>) => apiResponse.data));
    }

    /**
     * List daily revenue records for an organization within a UTC date range of at most 4030 days. Optionally filter by partner, product, entitlement, buyer, or currency.
     * list daily revenue records
     * @param orgId Organization ID
     * @param [partner] Cloud Partner
     * @param [productId] Filter daily revenue records by the given product ID
     * @param [buyerId] Filter daily revenue records by the given buyer ID
     * @param [entitlementId] Filter daily revenue records by the given entitlement ID
     * @param [currency] Filter by ISO 4217 currency code; ALL includes every currency
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     */
    public listDailyRevenueRecordsWithHttpInfo(orgId: string, partner?: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE', productId?: string, buyerId?: string, entitlementId?: string, currency?: string, startDate?: string, endDate?: string, _options?: ConfigurationOptions): Observable<HttpInfo<Array<RevenueRecord>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listDailyRevenueRecords(orgId, partner, productId, buyerId, entitlementId, currency, startDate, endDate, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listDailyRevenueRecordsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List daily revenue records for an organization within a UTC date range of at most 4030 days. Optionally filter by partner, product, entitlement, buyer, or currency.
     * list daily revenue records
     * @param orgId Organization ID
     * @param [partner] Cloud Partner
     * @param [productId] Filter daily revenue records by the given product ID
     * @param [buyerId] Filter daily revenue records by the given buyer ID
     * @param [entitlementId] Filter daily revenue records by the given entitlement ID
     * @param [currency] Filter by ISO 4217 currency code; ALL includes every currency
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     */
    public listDailyRevenueRecords(orgId: string, partner?: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE', productId?: string, buyerId?: string, entitlementId?: string, currency?: string, startDate?: string, endDate?: string, _options?: ConfigurationOptions): Observable<Array<RevenueRecord>> {
        return this.listDailyRevenueRecordsWithHttpInfo(orgId, partner, productId, buyerId, entitlementId, currency, startDate, endDate, _options).pipe(map((apiResponse: HttpInfo<Array<RevenueRecord>>) => apiResponse.data));
    }

    /**
     * list the raw revenue record details for the given organization, partner, product, entitlement, or buyer.
     * list revenue record details
     * @param orgId Organization ID
     * @param partner Cloud Partner
     * @param [productId] Filter revenue record details by the given product ID
     * @param [buyerId] Filter revenue record details by the given buyer ID
     * @param [entitlementId] Filter revenue record details by the given entitlement ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listRevenueRecordDetailsWithHttpInfo(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE' | 'ORACLE', productId?: string, buyerId?: string, entitlementId?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListRevenueRecordDetailsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listRevenueRecordDetails(orgId, partner, productId, buyerId, entitlementId, startDate, endDate, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listRevenueRecordDetailsWithHttpInfo(rsp)));
            }));
    }

    /**
     * list the raw revenue record details for the given organization, partner, product, entitlement, or buyer.
     * list revenue record details
     * @param orgId Organization ID
     * @param partner Cloud Partner
     * @param [productId] Filter revenue record details by the given product ID
     * @param [buyerId] Filter revenue record details by the given buyer ID
     * @param [entitlementId] Filter revenue record details by the given entitlement ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listRevenueRecordDetails(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE' | 'ORACLE', productId?: string, buyerId?: string, entitlementId?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListRevenueRecordDetailsResponse> {
        return this.listRevenueRecordDetailsWithHttpInfo(orgId, partner, productId, buyerId, entitlementId, startDate, endDate, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListRevenueRecordDetailsResponse>) => apiResponse.data));
    }

    /**
     * list the revenue records for the given organization, product, entitlement, or buyer. The date range spans at most 731 days.
     * list revenue records
     * @param orgId Organization ID
     * @param partner Cloud Partner
     * @param [productId] Filter revenue records by the given product ID
     * @param [entitlementId] Filter revenue records by the given entitlement ID
     * @param [buyerId] Filter revenue records by the given buyer ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listRevenueRecordsWithHttpInfo(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE', productId?: string, entitlementId?: string, buyerId?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListRevenueRecordsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listRevenueRecords(orgId, partner, productId, entitlementId, buyerId, startDate, endDate, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listRevenueRecordsWithHttpInfo(rsp)));
            }));
    }

    /**
     * list the revenue records for the given organization, product, entitlement, or buyer. The date range spans at most 731 days.
     * list revenue records
     * @param orgId Organization ID
     * @param partner Cloud Partner
     * @param [productId] Filter revenue records by the given product ID
     * @param [entitlementId] Filter revenue records by the given entitlement ID
     * @param [buyerId] Filter revenue records by the given buyer ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listRevenueRecords(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE', productId?: string, entitlementId?: string, buyerId?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListRevenueRecordsResponse> {
        return this.listRevenueRecordsWithHttpInfo(orgId, partner, productId, entitlementId, buyerId, startDate, endDate, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListRevenueRecordsResponse>) => apiResponse.data));
    }

    /**
     * list the daily records of the usage metering from the cloud marketplace for the given organization, entitlement, or buyer.
     * list usage metering daily records
     * @param orgId Organization ID
     * @param partner Filter by the Cloud Partner
     * @param [buyerId] Filter usage metering daily records by the given buyer ID
     * @param [entitlementId] Filter usage metering daily records by the given entitlement ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listUsageMeteringDailyRecordsWithHttpInfo(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE', buyerId?: string, entitlementId?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListUsageMeteringDailyRecordsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listUsageMeteringDailyRecords(orgId, partner, buyerId, entitlementId, startDate, endDate, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listUsageMeteringDailyRecordsWithHttpInfo(rsp)));
            }));
    }

    /**
     * list the daily records of the usage metering from the cloud marketplace for the given organization, entitlement, or buyer.
     * list usage metering daily records
     * @param orgId Organization ID
     * @param partner Filter by the Cloud Partner
     * @param [buyerId] Filter usage metering daily records by the given buyer ID
     * @param [entitlementId] Filter usage metering daily records by the given entitlement ID
     * @param [startDate] start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * @param [endDate] end date (UTC) in YYYY-MM-DD format, default is today
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listUsageMeteringDailyRecords(orgId: string, partner: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE', buyerId?: string, entitlementId?: string, startDate?: string, endDate?: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListUsageMeteringDailyRecordsResponse> {
        return this.listUsageMeteringDailyRecordsWithHttpInfo(orgId, partner, buyerId, entitlementId, startDate, endDate, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListUsageMeteringDailyRecordsResponse>) => apiResponse.data));
    }

}

import { SearchApiRequestFactory, SearchApiResponseProcessor} from "../apis/SearchApi";
export class ObservableSearchApi {
    private requestFactory: SearchApiRequestFactory;
    private responseProcessor: SearchApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: SearchApiRequestFactory,
        responseProcessor?: SearchApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new SearchApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new SearchApiResponseProcessor();
    }

    /**
     * Search across products, offers, etc. using fuzzy name + full-text match.
     * Global search
     * @param orgId Organization ID
     * @param q Search query
     * @param [types] Comma-separated object types (e.g. product,offer)
     * @param [limit] Page size (default 20)
     * @param [cursor] Cursor (offset:query base64 encoded)
     */
    public listSearchableObjectsWithHttpInfo(orgId: string, q: string, types?: string, limit?: number, cursor?: string, _options?: ConfigurationOptions): Observable<HttpInfo<SearchResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listSearchableObjects(orgId, q, types, limit, cursor, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listSearchableObjectsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Search across products, offers, etc. using fuzzy name + full-text match.
     * Global search
     * @param orgId Organization ID
     * @param q Search query
     * @param [types] Comma-separated object types (e.g. product,offer)
     * @param [limit] Page size (default 20)
     * @param [cursor] Cursor (offset:query base64 encoded)
     */
    public listSearchableObjects(orgId: string, q: string, types?: string, limit?: number, cursor?: string, _options?: ConfigurationOptions): Observable<SearchResponse> {
        return this.listSearchableObjectsWithHttpInfo(orgId, q, types, limit, cursor, _options).pipe(map((apiResponse: HttpInfo<SearchResponse>) => apiResponse.data));
    }

}

import { SupportApiRequestFactory, SupportApiResponseProcessor} from "../apis/SupportApi";
export class ObservableSupportApi {
    private requestFactory: SupportApiRequestFactory;
    private responseProcessor: SupportApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: SupportApiRequestFactory,
        responseProcessor?: SupportApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new SupportApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new SupportApiResponseProcessor();
    }

    /**
     * Close a support ticket, setting its status to DONE. Closing a ticket that is already finished returns 400; an unknown ticket returns 404.
     * close support ticket
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     */
    public closeSupportTicketWithHttpInfo(orgId: string, ticketId: string, _options?: ConfigurationOptions): Observable<HttpInfo<SupportTicket>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.closeSupportTicket(orgId, ticketId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.closeSupportTicketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Close a support ticket, setting its status to DONE. Closing a ticket that is already finished returns 400; an unknown ticket returns 404.
     * close support ticket
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     */
    public closeSupportTicket(orgId: string, ticketId: string, _options?: ConfigurationOptions): Observable<SupportTicket> {
        return this.closeSupportTicketWithHttpInfo(orgId, ticketId, _options).pipe(map((apiResponse: HttpInfo<SupportTicket>) => apiResponse.data));
    }

    /**
     * Stores a file against the organization, with no ticket, for an image pasted while a ticket is still being written. Requires inline=true — there is no ticket to post a timeline comment on — and returns the URL to reference the file by, which belongs in the description the caller is about to submit. Only images can be attached: PNG, JPEG, GIF or WebP, judged by the file\'s bytes, up to 10 MiB each.
     * create a support attachment before the ticket exists
     * @param orgId Organization ID
     * @param inline Must be &#x60;true&#x60;
     * @param file File to upload
     */
    public createOrgSupportAttachmentWithHttpInfo(orgId: string, inline: string, file: HttpFile, _options?: ConfigurationOptions): Observable<HttpInfo<Array<SupportTicketAttachment>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createOrgSupportAttachment(orgId, inline, file, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createOrgSupportAttachmentWithHttpInfo(rsp)));
            }));
    }

    /**
     * Stores a file against the organization, with no ticket, for an image pasted while a ticket is still being written. Requires inline=true — there is no ticket to post a timeline comment on — and returns the URL to reference the file by, which belongs in the description the caller is about to submit. Only images can be attached: PNG, JPEG, GIF or WebP, judged by the file\'s bytes, up to 10 MiB each.
     * create a support attachment before the ticket exists
     * @param orgId Organization ID
     * @param inline Must be &#x60;true&#x60;
     * @param file File to upload
     */
    public createOrgSupportAttachment(orgId: string, inline: string, file: HttpFile, _options?: ConfigurationOptions): Observable<Array<SupportTicketAttachment>> {
        return this.createOrgSupportAttachmentWithHttpInfo(orgId, inline, file, _options).pipe(map((apiResponse: HttpInfo<Array<SupportTicketAttachment>>) => apiResponse.data));
    }

    /**
     * Create a support ticket for the organization. name is the title and description the body. priority must be LOW, NORMAL, HIGH or URGENT; taskType, if set, must be Task (the default), Bug or Feature Request; every watcher must be an existing user ID. Any of these failing returns 400.
     * create support ticket
     * @param orgId Organization ID
     * @param body Ticket create request
     */
    public createSupportTicketWithHttpInfo(orgId: string, body: SupportTicket, _options?: ConfigurationOptions): Observable<HttpInfo<SupportTicket>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createSupportTicket(orgId, body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createSupportTicketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Create a support ticket for the organization. name is the title and description the body. priority must be LOW, NORMAL, HIGH or URGENT; taskType, if set, must be Task (the default), Bug or Feature Request; every watcher must be an existing user ID. Any of these failing returns 400.
     * create support ticket
     * @param orgId Organization ID
     * @param body Ticket create request
     */
    public createSupportTicket(orgId: string, body: SupportTicket, _options?: ConfigurationOptions): Observable<SupportTicket> {
        return this.createSupportTicketWithHttpInfo(orgId, body, _options).pipe(map((apiResponse: HttpInfo<SupportTicket>) => apiResponse.data));
    }

    /**
     * Attaches up to 10 files to the ticket, each posted to its timeline, up to 10 MiB each. PNG, JPEG, GIF and WebP images are embedded in the comment; any other file, such as a PDF, CSV or Office document, is linked for download. With inline=true only images can be attached, judged by the file\'s bytes. The whole batch is checked before any file is stored.
     * create support ticket attachment
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param file File to upload
     */
    public createSupportTicketAttachmentWithHttpInfo(orgId: string, ticketId: string, file: HttpFile, _options?: ConfigurationOptions): Observable<HttpInfo<Array<SupportTicketAttachment>>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createSupportTicketAttachment(orgId, ticketId, file, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createSupportTicketAttachmentWithHttpInfo(rsp)));
            }));
    }

    /**
     * Attaches up to 10 files to the ticket, each posted to its timeline, up to 10 MiB each. PNG, JPEG, GIF and WebP images are embedded in the comment; any other file, such as a PDF, CSV or Office document, is linked for download. With inline=true only images can be attached, judged by the file\'s bytes. The whole batch is checked before any file is stored.
     * create support ticket attachment
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param file File to upload
     */
    public createSupportTicketAttachment(orgId: string, ticketId: string, file: HttpFile, _options?: ConfigurationOptions): Observable<Array<SupportTicketAttachment>> {
        return this.createSupportTicketAttachmentWithHttpInfo(orgId, ticketId, file, _options).pipe(map((apiResponse: HttpInfo<Array<SupportTicketAttachment>>) => apiResponse.data));
    }

    /**
     * Add a comment (comment_text) to a support ticket\'s timeline. Comments cannot be added to a finished ticket (400), only users can comment (API clients receive 405), and an unknown ticket returns 404.
     * create support ticket comment
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param body Comment to add
     */
    public createSupportTicketCommentWithHttpInfo(orgId: string, ticketId: string, body: SupportTicketComment, _options?: ConfigurationOptions): Observable<HttpInfo<SupportTicketComment>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.createSupportTicketComment(orgId, ticketId, body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.createSupportTicketCommentWithHttpInfo(rsp)));
            }));
    }

    /**
     * Add a comment (comment_text) to a support ticket\'s timeline. Comments cannot be added to a finished ticket (400), only users can comment (API clients receive 405), and an unknown ticket returns 404.
     * create support ticket comment
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param body Comment to add
     */
    public createSupportTicketComment(orgId: string, ticketId: string, body: SupportTicketComment, _options?: ConfigurationOptions): Observable<SupportTicketComment> {
        return this.createSupportTicketCommentWithHttpInfo(orgId, ticketId, body, _options).pipe(map((apiResponse: HttpInfo<SupportTicketComment>) => apiResponse.data));
    }

    /**
     * Authenticated download of a support-ticket attachment. Verifies that the caller\'s org owns the ticket and that the ticket references this attachment, then redirects to a short-lived signed URL. Pass format=JSON to receive that URL in the response body, which is what a browser requires: it cannot follow this redirect, because the Authorization header makes the request preflighted and a preflighted request that is redirected to another origin fails.
     * download support ticket attachment
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param attachmentId Attachment ID
     * @param [format] Set to JSON to receive the signed URL in the response body. Omit for the default redirect.
     */
    public downloadSupportTicketAttachmentWithHttpInfo(orgId: string, ticketId: string, attachmentId: string, format?: string, _options?: ConfigurationOptions): Observable<HttpInfo<SupportTicketAttachmentURL>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.downloadSupportTicketAttachment(orgId, ticketId, attachmentId, format, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.downloadSupportTicketAttachmentWithHttpInfo(rsp)));
            }));
    }

    /**
     * Authenticated download of a support-ticket attachment. Verifies that the caller\'s org owns the ticket and that the ticket references this attachment, then redirects to a short-lived signed URL. Pass format=JSON to receive that URL in the response body, which is what a browser requires: it cannot follow this redirect, because the Authorization header makes the request preflighted and a preflighted request that is redirected to another origin fails.
     * download support ticket attachment
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param attachmentId Attachment ID
     * @param [format] Set to JSON to receive the signed URL in the response body. Omit for the default redirect.
     */
    public downloadSupportTicketAttachment(orgId: string, ticketId: string, attachmentId: string, format?: string, _options?: ConfigurationOptions): Observable<SupportTicketAttachmentURL> {
        return this.downloadSupportTicketAttachmentWithHttpInfo(orgId, ticketId, attachmentId, format, _options).pipe(map((apiResponse: HttpInfo<SupportTicketAttachmentURL>) => apiResponse.data));
    }

    /**
     * Downloads a GitHub Release file referenced by the ticket. Requires ticket read permission.
     * Download a support-ticket file
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param attachmentId Attachment ID
     */
    public downloadSupportTicketFileWithHttpInfo(orgId: string, ticketId: string, attachmentId: string, _options?: ConfigurationOptions): Observable<HttpInfo<HttpFile>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.downloadSupportTicketFile(orgId, ticketId, attachmentId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.downloadSupportTicketFileWithHttpInfo(rsp)));
            }));
    }

    /**
     * Downloads a GitHub Release file referenced by the ticket. Requires ticket read permission.
     * Download a support-ticket file
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param attachmentId Attachment ID
     */
    public downloadSupportTicketFile(orgId: string, ticketId: string, attachmentId: string, _options?: ConfigurationOptions): Observable<HttpFile> {
        return this.downloadSupportTicketFileWithHttpInfo(orgId, ticketId, attachmentId, _options).pipe(map((apiResponse: HttpInfo<HttpFile>) => apiResponse.data));
    }

    /**
     * Get a support ticket with its description and comment timeline. Returns 404 when the organization has no such ticket.
     * get support ticket
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     */
    public getSupportTicketWithHttpInfo(orgId: string, ticketId: string, _options?: ConfigurationOptions): Observable<HttpInfo<SupportTicket>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getSupportTicket(orgId, ticketId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getSupportTicketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Get a support ticket with its description and comment timeline. Returns 404 when the organization has no such ticket.
     * get support ticket
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     */
    public getSupportTicket(orgId: string, ticketId: string, _options?: ConfigurationOptions): Observable<SupportTicket> {
        return this.getSupportTicketWithHttpInfo(orgId, ticketId, _options).pipe(map((apiResponse: HttpInfo<SupportTicket>) => apiResponse.data));
    }

    /**
     * List the organization\'s support tickets, newest first. Deleted tickets are not listed. totalCount is returned only on the first page (offset 0). An invalid limit or offset returns 400.
     * list support tickets
     * @param orgId Organization ID
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listSupportTicketsWithHttpInfo(orgId: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<HttpInfo<ListSupportTicketsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.listSupportTickets(orgId, limit, offset, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.listSupportTicketsWithHttpInfo(rsp)));
            }));
    }

    /**
     * List the organization\'s support tickets, newest first. Deleted tickets are not listed. totalCount is returned only on the first page (offset 0). An invalid limit or offset returns 400.
     * list support tickets
     * @param orgId Organization ID
     * @param [limit] List pagination size, default 1000, max value is 1000
     * @param [offset] List pagination offset, default 0
     */
    public listSupportTickets(orgId: string, limit?: number, offset?: number, _options?: ConfigurationOptions): Observable<ListSupportTicketsResponse> {
        return this.listSupportTicketsWithHttpInfo(orgId, limit, offset, _options).pipe(map((apiResponse: HttpInfo<ListSupportTicketsResponse>) => apiResponse.data));
    }

    /**
     * Reopen a finished support ticket, setting its status to OPEN. Reopening a ticket that is not finished returns 400; an unknown ticket returns 404.
     * reopen support ticket
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     */
    public reopenSupportTicketWithHttpInfo(orgId: string, ticketId: string, _options?: ConfigurationOptions): Observable<HttpInfo<SupportTicket>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.reopenSupportTicket(orgId, ticketId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.reopenSupportTicketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Reopen a finished support ticket, setting its status to OPEN. Reopening a ticket that is not finished returns 400; an unknown ticket returns 404.
     * reopen support ticket
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     */
    public reopenSupportTicket(orgId: string, ticketId: string, _options?: ConfigurationOptions): Observable<SupportTicket> {
        return this.reopenSupportTicketWithHttpInfo(orgId, ticketId, _options).pipe(map((apiResponse: HttpInfo<SupportTicket>) => apiResponse.data));
    }

    /**
     * Update a support ticket\'s priority and watchers. priority is required and must be LOW, NORMAL, HIGH or URGENT; watchers replaces the watcher list, and each must be an existing user ID. Use CloseSupportTicket and ReopenSupportTicket to change the status. Returns 404 when the organization has no such ticket, and 409 while the ticket is being migrated.
     * update support ticket
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param body Ticket update request
     */
    public updateSupportTicketWithHttpInfo(orgId: string, ticketId: string, body: UpdateSupportTicketRequest, _options?: ConfigurationOptions): Observable<HttpInfo<SupportTicket>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.updateSupportTicket(orgId, ticketId, body, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.updateSupportTicketWithHttpInfo(rsp)));
            }));
    }

    /**
     * Update a support ticket\'s priority and watchers. priority is required and must be LOW, NORMAL, HIGH or URGENT; watchers replaces the watcher list, and each must be an existing user ID. Use CloseSupportTicket and ReopenSupportTicket to change the status. Returns 404 when the organization has no such ticket, and 409 while the ticket is being migrated.
     * update support ticket
     * @param orgId Organization ID
     * @param ticketId Ticket ID
     * @param body Ticket update request
     */
    public updateSupportTicket(orgId: string, ticketId: string, body: UpdateSupportTicketRequest, _options?: ConfigurationOptions): Observable<SupportTicket> {
        return this.updateSupportTicketWithHttpInfo(orgId, ticketId, body, _options).pipe(map((apiResponse: HttpInfo<SupportTicket>) => apiResponse.data));
    }

}
