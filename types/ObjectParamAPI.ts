import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions } from '../configuration'
import type { Middleware } from '../middleware';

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

import { ObservableAIUsageApi } from "./ObservableAPI";
import { AIUsageApiRequestFactory, AIUsageApiResponseProcessor} from "../apis/AIUsageApi";

export interface AIUsageApiGetAIUsageRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof AIUsageApigetAIUsage
     */
    orgId: string
    /**
     * Start time (RFC3339 format)
     * Defaults to: undefined
     * @type string
     * @memberof AIUsageApigetAIUsage
     */
    startTime: string
    /**
     * End time (RFC3339 format)
     * Defaults to: undefined
     * @type string
     * @memberof AIUsageApigetAIUsage
     */
    endTime: string
    /**
     * Maximum number of records to return (default: 1000, max: 10000)
     * Defaults to: undefined
     * @type number
     * @memberof AIUsageApigetAIUsage
     */
    limit?: number
    /**
     * Number of records to skip for pagination (default: 0)
     * Defaults to: undefined
     * @type number
     * @memberof AIUsageApigetAIUsage
     */
    offset?: number
}

export class ObjectAIUsageApi {
    private api: ObservableAIUsageApi

    public constructor(configuration: Configuration, requestFactory?: AIUsageApiRequestFactory, responseProcessor?: AIUsageApiResponseProcessor) {
        this.api = new ObservableAIUsageApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Returns AI token usage records for the specified time range (max 90 days). Records are hourly aggregates that can be further grouped by the client. Supports pagination via limit and offset parameters.
     * get AI usage data
     * @param param the request object
     */
    public getAIUsageWithHttpInfo(param: AIUsageApiGetAIUsageRequest, options?: ConfigurationOptions): Promise<HttpInfo<GetAIUsageResponse>> {
        return this.api.getAIUsageWithHttpInfo(param.orgId, param.startTime, param.endTime, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Returns AI token usage records for the specified time range (max 90 days). Records are hourly aggregates that can be further grouped by the client. Supports pagination via limit and offset parameters.
     * get AI usage data
     * @param param the request object
     */
    public getAIUsage(param: AIUsageApiGetAIUsageRequest, options?: ConfigurationOptions): Promise<GetAIUsageResponse> {
        return this.api.getAIUsage(param.orgId, param.startTime, param.endTime, param.limit, param.offset,  options).toPromise();
    }

}

import { ObservableAPIApi } from "./ObservableAPI";
import { APIApiRequestFactory, APIApiResponseProcessor} from "../apis/APIApi";

export interface APIApiGetApiClientRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof APIApigetApiClient
     */
    orgId: string
    /**
     * API client ID
     * Defaults to: undefined
     * @type string
     * @memberof APIApigetApiClient
     */
    apiClientId: string
}

export interface APIApiListApiClientsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof APIApilistApiClients
     */
    orgId: string
}

export class ObjectAPIApi {
    private api: ObservableAPIApi

    public constructor(configuration: Configuration, requestFactory?: APIApiRequestFactory, responseProcessor?: APIApiResponseProcessor) {
        this.api = new ObservableAPIApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Get the API client by ID.
     * get api client
     * @param param the request object
     */
    public getApiClientWithHttpInfo(param: APIApiGetApiClientRequest, options?: ConfigurationOptions): Promise<HttpInfo<LibIdentityApiClient>> {
        return this.api.getApiClientWithHttpInfo(param.orgId, param.apiClientId,  options).toPromise();
    }

    /**
     * Get the API client by ID.
     * get api client
     * @param param the request object
     */
    public getApiClient(param: APIApiGetApiClientRequest, options?: ConfigurationOptions): Promise<LibIdentityApiClient> {
        return this.api.getApiClient(param.orgId, param.apiClientId,  options).toPromise();
    }

    /**
     * List all API clients in the given organization.
     * list api clients
     * @param param the request object
     */
    public listApiClientsWithHttpInfo(param: APIApiListApiClientsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<LibIdentityApiClient>>> {
        return this.api.listApiClientsWithHttpInfo(param.orgId,  options).toPromise();
    }

    /**
     * List all API clients in the given organization.
     * list api clients
     * @param param the request object
     */
    public listApiClients(param: APIApiListApiClientsRequest, options?: ConfigurationOptions): Promise<Array<LibIdentityApiClient>> {
        return this.api.listApiClients(param.orgId,  options).toPromise();
    }

}

import { ObservableAuditingApi } from "./ObservableAPI";
import { AuditingApiRequestFactory, AuditingApiResponseProcessor} from "../apis/AuditingApi";

export interface AuditingApiQueryAuditingEventsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof AuditingApiqueryAuditingEvents
     */
    orgId: string
    /**
     * Number of items per page (default: 10, max: 1000)
     * Defaults to: undefined
     * @type number
     * @memberof AuditingApiqueryAuditingEvents
     */
    pageSize?: number
    /**
     * Page number (default: 1)
     * Defaults to: undefined
     * @type number
     * @memberof AuditingApiqueryAuditingEvents
     */
    pageNumber?: number
    /**
     * LISP-style filter expression (e.g., \&#39;(&#x3D; event_type \\
     * Defaults to: undefined
     * @type string
     * @memberof AuditingApiqueryAuditingEvents
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,event_type:asc\&#39; or \&#39;-creation_time,event_type\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof AuditingApiqueryAuditingEvents
     */
    s?: string
}

export class ObjectAuditingApi {
    private api: ObservableAuditingApi

    public constructor(configuration: Configuration, requestFactory?: AuditingApiRequestFactory, responseProcessor?: AuditingApiResponseProcessor) {
        this.api = new ObservableAuditingApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Query auditing events with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query auditing events
     * @param param the request object
     */
    public queryAuditingEventsWithHttpInfo(param: AuditingApiQueryAuditingEventsRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseAuditingEvent>> {
        return this.api.queryAuditingEventsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * Query auditing events with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query auditing events
     * @param param the request object
     */
    public queryAuditingEvents(param: AuditingApiQueryAuditingEventsRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseAuditingEvent> {
        return this.api.queryAuditingEvents(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

}

import { ObservableBillingApi } from "./ObservableAPI";
import { BillingApiRequestFactory, BillingApiResponseProcessor} from "../apis/BillingApi";

export interface BillingApiCreateRefundRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApicreateRefund
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApicreateRefund
     */
    buyerId: string
    /**
     * Payment transaction ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApicreateRefund
     */
    paymentTransactionId: string
    /**
     * Refund amount
     * Defaults to: undefined
     * @type number
     * @memberof BillingApicreateRefund
     */
    amount: number
}

export interface BillingApiGetInvoiceRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApigetInvoice
     */
    orgId: string
    /**
     * Invoice ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApigetInvoice
     */
    invoiceId: string
}

export interface BillingApiIssueInvoiceRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApiissueInvoice
     */
    orgId: string
    /**
     * Invoice ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApiissueInvoice
     */
    invoiceId: string
    /**
     * List of Contact IDs
     * @type Array&lt;string&gt;
     * @memberof BillingApiissueInvoice
     */
    contactIds?: Array<string>
}

export interface BillingApiListInvoicesRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistInvoices
     */
    orgId: string
    /**
     * Optional, filter by the entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistInvoices
     */
    entitlementId?: string
    /**
     * Optional, filter by the given buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistInvoices
     */
    buyerId?: string
    /**
     * Optional, filter by invoice status (case-insensitive); if not provided, invoices of every status are returned
     * Defaults to: undefined
     * @type &#39;DRAFT&#39; | &#39;FINALIZED&#39; | &#39;PAID&#39; | &#39;WRITTEN_OFF&#39; | &#39;CANCELED&#39; | &#39;DELETED&#39; | &#39;&#39;
     * @memberof BillingApilistInvoices
     */
    status?: 'DRAFT' | 'FINALIZED' | 'PAID' | 'WRITTEN_OFF' | 'CANCELED' | 'DELETED' | ''
    /**
     * Not applied; every matching invoice is returned
     * Defaults to: undefined
     * @type number
     * @memberof BillingApilistInvoices
     */
    limit?: number
    /**
     * Not applied; every matching invoice is returned
     * Defaults to: undefined
     * @type number
     * @memberof BillingApilistInvoices
     */
    offset?: number
}

export interface BillingApiListPaymentTransactionsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistPaymentTransactions
     */
    orgId: string
    /**
     * Optional, filter by the given buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistPaymentTransactions
     */
    buyerId?: string
    /**
     * Optional, filter by the given entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistPaymentTransactions
     */
    entitlementId?: string
    /**
     * Optional, filter by the given invoice ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistPaymentTransactions
     */
    invoiceId?: string
    /**
     * Optional, filter by status
     * Defaults to: undefined
     * @type &#39;PENDING&#39; | &#39;PROCESSING&#39; | &#39;SUCCESS&#39; | &#39;FAILED&#39;
     * @memberof BillingApilistPaymentTransactions
     */
    status?: 'PENDING' | 'PROCESSING' | 'SUCCESS' | 'FAILED'
    /**
     * Optional, filter by transaction type
     * Defaults to: undefined
     * @type &#39;CHARGE&#39; | &#39;REFUND&#39; | &#39;CREDIT_MEMO&#39;
     * @memberof BillingApilistPaymentTransactions
     */
    type?: 'CHARGE' | 'REFUND' | 'CREDIT_MEMO'
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof BillingApilistPaymentTransactions
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof BillingApilistPaymentTransactions
     */
    offset?: number
}

export interface BillingApiListRefundOfPaymentTransactionRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistRefundOfPaymentTransaction
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistRefundOfPaymentTransaction
     */
    buyerId: string
    /**
     * Payment transaction ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApilistRefundOfPaymentTransaction
     */
    paymentTransactionId: string
}

export interface BillingApiPayInvoiceRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApipayInvoice
     */
    orgId: string
    /**
     * Invoice ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApipayInvoice
     */
    invoiceId: string
}

export interface BillingApiPreviewInvoiceEmailRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApipreviewInvoiceEmail
     */
    orgId: string
    /**
     * Invoice ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApipreviewInvoiceEmail
     */
    invoiceId: string
}

export interface BillingApiUpdateInvoiceInfoRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApiupdateInvoiceInfo
     */
    orgId: string
    /**
     * Invoice ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApiupdateInvoiceInfo
     */
    invoiceId: string
    /**
     * Update Invoice Info Request Params
     * @type UpdateInvoiceInfoRequest
     * @memberof BillingApiupdateInvoiceInfo
     */
    data: UpdateInvoiceInfoRequest
}

export interface BillingApiVoidInvoiceRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApivoidInvoice
     */
    orgId: string
    /**
     * Invoice ID
     * Defaults to: undefined
     * @type string
     * @memberof BillingApivoidInvoice
     */
    invoiceId: string
}

export class ObjectBillingApi {
    private api: ObservableBillingApi

    public constructor(configuration: Configuration, requestFactory?: BillingApiRequestFactory, responseProcessor?: BillingApiResponseProcessor) {
        this.api = new ObservableBillingApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * create refund on the payment transaction, support partial refunds multiple times.
     * create refund
     * @param param the request object
     */
    public createRefundWithHttpInfo(param: BillingApiCreateRefundRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingPaymentTransaction>> {
        return this.api.createRefundWithHttpInfo(param.orgId, param.buyerId, param.paymentTransactionId, param.amount,  options).toPromise();
    }

    /**
     * create refund on the payment transaction, support partial refunds multiple times.
     * create refund
     * @param param the request object
     */
    public createRefund(param: BillingApiCreateRefundRequest, options?: ConfigurationOptions): Promise<BillingPaymentTransaction> {
        return this.api.createRefund(param.orgId, param.buyerId, param.paymentTransactionId, param.amount,  options).toPromise();
    }

    /**
     * Get the invoice by ID
     * get invoice
     * @param param the request object
     */
    public getInvoiceWithHttpInfo(param: BillingApiGetInvoiceRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingInvoice>> {
        return this.api.getInvoiceWithHttpInfo(param.orgId, param.invoiceId,  options).toPromise();
    }

    /**
     * Get the invoice by ID
     * get invoice
     * @param param the request object
     */
    public getInvoice(param: BillingApiGetInvoiceRequest, options?: ConfigurationOptions): Promise<BillingInvoice> {
        return this.api.getInvoice(param.orgId, param.invoiceId,  options).toPromise();
    }

    /**
     * Issue the invoice immediately. It can be used for manual issue or reissue invoice.
     * issue invoice
     * @param param the request object
     */
    public issueInvoiceWithHttpInfo(param: BillingApiIssueInvoiceRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingInvoice>> {
        return this.api.issueInvoiceWithHttpInfo(param.orgId, param.invoiceId, param.contactIds,  options).toPromise();
    }

    /**
     * Issue the invoice immediately. It can be used for manual issue or reissue invoice.
     * issue invoice
     * @param param the request object
     */
    public issueInvoice(param: BillingApiIssueInvoiceRequest, options?: ConfigurationOptions): Promise<BillingInvoice> {
        return this.api.issueInvoice(param.orgId, param.invoiceId, param.contactIds,  options).toPromise();
    }

    /**
     * List the organization\'s invoices, optionally filtered by entitlement, buyer and status. limit and offset are not applied: every matching invoice is returned.
     * list invoices
     * @param param the request object
     */
    public listInvoicesWithHttpInfo(param: BillingApiListInvoicesRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<BillingInvoice>>> {
        return this.api.listInvoicesWithHttpInfo(param.orgId, param.entitlementId, param.buyerId, param.status, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List the organization\'s invoices, optionally filtered by entitlement, buyer and status. limit and offset are not applied: every matching invoice is returned.
     * list invoices
     * @param param the request object
     */
    public listInvoices(param: BillingApiListInvoicesRequest, options?: ConfigurationOptions): Promise<Array<BillingInvoice>> {
        return this.api.listInvoices(param.orgId, param.entitlementId, param.buyerId, param.status, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List payment transactions with pagination and filters
     * list payment transactions
     * @param param the request object
     */
    public listPaymentTransactionsWithHttpInfo(param: BillingApiListPaymentTransactionsRequest, options?: ConfigurationOptions): Promise<HttpInfo<PaymentTransactionListPaymentTransactionsResponse>> {
        return this.api.listPaymentTransactionsWithHttpInfo(param.orgId, param.buyerId, param.entitlementId, param.invoiceId, param.status, param.type, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List payment transactions with pagination and filters
     * list payment transactions
     * @param param the request object
     */
    public listPaymentTransactions(param: BillingApiListPaymentTransactionsRequest, options?: ConfigurationOptions): Promise<PaymentTransactionListPaymentTransactionsResponse> {
        return this.api.listPaymentTransactions(param.orgId, param.buyerId, param.entitlementId, param.invoiceId, param.status, param.type, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list refunds of the payment transactions.
     * list refunds
     * @param param the request object
     */
    public listRefundOfPaymentTransactionWithHttpInfo(param: BillingApiListRefundOfPaymentTransactionRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<BillingPaymentTransaction>>> {
        return this.api.listRefundOfPaymentTransactionWithHttpInfo(param.orgId, param.buyerId, param.paymentTransactionId,  options).toPromise();
    }

    /**
     * list refunds of the payment transactions.
     * list refunds
     * @param param the request object
     */
    public listRefundOfPaymentTransaction(param: BillingApiListRefundOfPaymentTransactionRequest, options?: ConfigurationOptions): Promise<Array<BillingPaymentTransaction>> {
        return this.api.listRefundOfPaymentTransaction(param.orgId, param.buyerId, param.paymentTransactionId,  options).toPromise();
    }

    /**
     * Initiate the payment for the invoice immediately. It can be used for manual payment or retry payment.
     * pay invoice
     * @param param the request object
     */
    public payInvoiceWithHttpInfo(param: BillingApiPayInvoiceRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingInvoice>> {
        return this.api.payInvoiceWithHttpInfo(param.orgId, param.invoiceId,  options).toPromise();
    }

    /**
     * Initiate the payment for the invoice immediately. It can be used for manual payment or retry payment.
     * pay invoice
     * @param param the request object
     */
    public payInvoice(param: BillingApiPayInvoiceRequest, options?: ConfigurationOptions): Promise<BillingInvoice> {
        return this.api.payInvoice(param.orgId, param.invoiceId,  options).toPromise();
    }

    /**
     * Returns the preview HTML content of the invoice issued email.
     * preview invoice email
     * @param param the request object
     */
    public previewInvoiceEmailWithHttpInfo(param: BillingApiPreviewInvoiceEmailRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.previewInvoiceEmailWithHttpInfo(param.orgId, param.invoiceId,  options).toPromise();
    }

    /**
     * Returns the preview HTML content of the invoice issued email.
     * preview invoice email
     * @param param the request object
     */
    public previewInvoiceEmail(param: BillingApiPreviewInvoiceEmailRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.previewInvoiceEmail(param.orgId, param.invoiceId,  options).toPromise();
    }

    /**
     * Update a draft invoice. Only dueDate, the overall discount (discountType and discountAmount) and memo can be updated.
     * update invoice info
     * @param param the request object
     */
    public updateInvoiceInfoWithHttpInfo(param: BillingApiUpdateInvoiceInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingInvoiceInfo>> {
        return this.api.updateInvoiceInfoWithHttpInfo(param.orgId, param.invoiceId, param.data,  options).toPromise();
    }

    /**
     * Update a draft invoice. Only dueDate, the overall discount (discountType and discountAmount) and memo can be updated.
     * update invoice info
     * @param param the request object
     */
    public updateInvoiceInfo(param: BillingApiUpdateInvoiceInfoRequest, options?: ConfigurationOptions): Promise<BillingInvoiceInfo> {
        return this.api.updateInvoiceInfo(param.orgId, param.invoiceId, param.data,  options).toPromise();
    }

    /**
     * Void the invoice. It can be used for manual void or cancel the invoice.
     * void invoice
     * @param param the request object
     */
    public voidInvoiceWithHttpInfo(param: BillingApiVoidInvoiceRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingInvoice>> {
        return this.api.voidInvoiceWithHttpInfo(param.orgId, param.invoiceId,  options).toPromise();
    }

    /**
     * Void the invoice. It can be used for manual void or cancel the invoice.
     * void invoice
     * @param param the request object
     */
    public voidInvoice(param: BillingApiVoidInvoiceRequest, options?: ConfigurationOptions): Promise<BillingInvoice> {
        return this.api.voidInvoice(param.orgId, param.invoiceId,  options).toPromise();
    }

}

import { ObservableBuyerApi } from "./ObservableAPI";
import { BuyerApiRequestFactory, BuyerApiResponseProcessor} from "../apis/BuyerApi";

export interface BuyerApiCloseCreditWalletRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApicloseCreditWallet
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApicloseCreditWallet
     */
    buyerId: string
    /**
     * Wallet ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApicloseCreditWallet
     */
    walletId: string
}

export interface BuyerApiCreateBuyerRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApicreateBuyer
     */
    orgId: string
    /**
     * CreateBuyerParams
     * @type CreateBuyerParams
     * @memberof BuyerApicreateBuyer
     */
    data: CreateBuyerParams
}

export interface BuyerApiCreateCreditWalletRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApicreateCreditWallet
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApicreateCreditWallet
     */
    buyerId: string
    /**
     * Request body
     * @type CreateCreditWalletParam
     * @memberof BuyerApicreateCreditWallet
     */
    request: CreateCreditWalletParam
}

export interface BuyerApiDeleteBuyerWalletRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApideleteBuyerWallet
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApideleteBuyerWallet
     */
    buyerId: string
    /**
     * Wallet ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApideleteBuyerWallet
     */
    walletId: string
}

export interface BuyerApiGetBuyerRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApigetBuyer
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApigetBuyer
     */
    buyerId: string
}

export interface BuyerApiListBuyerWalletsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApilistBuyerWallets
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApilistBuyerWallets
     */
    buyerId: string
}

export interface BuyerApiListBuyersRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApilistBuyers
     */
    orgId: string
    /**
     * filter by partner
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApilistBuyers
     */
    partner?: string
    /**
     * filter by email domain
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApilistBuyers
     */
    emailDomain?: string
    /**
     * filter by awsAccountId
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApilistBuyers
     */
    awsAccountId?: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof BuyerApilistBuyers
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof BuyerApilistBuyers
     */
    offset?: number
}

export interface BuyerApiQueryBuyersRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApiqueryBuyers
     */
    orgId: string
    /**
     * Number of items per page (default 10, max 1000)
     * Defaults to: undefined
     * @type number
     * @memberof BuyerApiqueryBuyers
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof BuyerApiqueryBuyers
     */
    pageNumber?: number
    /**
     * LISP-style filter expression (e.g., \&#39;(&#x3D; partner \\
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApiqueryBuyers
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApiqueryBuyers
     */
    s?: string
}

export interface BuyerApiSetBuyerDefaultWalletRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApisetBuyerDefaultWallet
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApisetBuyerDefaultWallet
     */
    buyerId: string
    /**
     * Wallet ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApisetBuyerDefaultWallet
     */
    walletId: string
}

export interface BuyerApiUpdateBuyerRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApiupdateBuyer
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApiupdateBuyer
     */
    buyerId: string
    /**
     * UpdateBuyerParams
     * @type UpdateBuyerParams
     * @memberof BuyerApiupdateBuyer
     */
    data: UpdateBuyerParams
}

export interface BuyerApiUpdateCreditWalletRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApiupdateCreditWallet
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApiupdateCreditWallet
     */
    buyerId: string
    /**
     * Wallet ID
     * Defaults to: undefined
     * @type string
     * @memberof BuyerApiupdateCreditWallet
     */
    walletId: string
    /**
     * Request body
     * @type UpdateCreditWalletParam
     * @memberof BuyerApiupdateCreditWallet
     */
    request: UpdateCreditWalletParam
}

export class ObjectBuyerApi {
    private api: ObservableBuyerApi

    public constructor(configuration: Configuration, requestFactory?: BuyerApiRequestFactory, responseProcessor?: BuyerApiResponseProcessor) {
        this.api = new ObservableBuyerApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Close the given credit wallet, if it\'s a payment method, sync to payment provider too. Once closed, it can\'t be used for payment.
     * close credit wallet
     * @param param the request object
     */
    public closeCreditWalletWithHttpInfo(param: BuyerApiCloseCreditWalletRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingWallet>> {
        return this.api.closeCreditWalletWithHttpInfo(param.orgId, param.buyerId, param.walletId,  options).toPromise();
    }

    /**
     * Close the given credit wallet, if it\'s a payment method, sync to payment provider too. Once closed, it can\'t be used for payment.
     * close credit wallet
     * @param param the request object
     */
    public closeCreditWallet(param: BuyerApiCloseCreditWalletRequest, options?: ConfigurationOptions): Promise<BillingWallet> {
        return this.api.closeCreditWallet(param.orgId, param.buyerId, param.walletId,  options).toPromise();
    }

    /**
     * Create a new buyer for Stripe or Adyen under the given organization. name, a partner of STRIPE or ADYEN, and paymentConfig.currency are required. For STRIPE, the buyer is linked to the Stripe customer given in stripeCustomerId (whose payment methods are saved as wallets), or a new Stripe customer is created; a stripeCustomerId or adyenCustomerId that another buyer already uses is rejected.
     * create buyer
     * @param param the request object
     */
    public createBuyerWithHttpInfo(param: BuyerApiCreateBuyerRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityBuyer>> {
        return this.api.createBuyerWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a new buyer for Stripe or Adyen under the given organization. name, a partner of STRIPE or ADYEN, and paymentConfig.currency are required. For STRIPE, the buyer is linked to the Stripe customer given in stripeCustomerId (whose payment methods are saved as wallets), or a new Stripe customer is created; a stripeCustomerId or adyenCustomerId that another buyer already uses is rejected.
     * create buyer
     * @param param the request object
     */
    public createBuyer(param: BuyerApiCreateBuyerRequest, options?: ConfigurationOptions): Promise<IdentityBuyer> {
        return this.api.createBuyer(param.orgId, param.data,  options).toPromise();
    }

    /**
     * create a new credit wallet for the buyer.
     * create credit wallet
     * @param param the request object
     */
    public createCreditWalletWithHttpInfo(param: BuyerApiCreateCreditWalletRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingWallet>> {
        return this.api.createCreditWalletWithHttpInfo(param.orgId, param.buyerId, param.request,  options).toPromise();
    }

    /**
     * create a new credit wallet for the buyer.
     * create credit wallet
     * @param param the request object
     */
    public createCreditWallet(param: BuyerApiCreateCreditWalletRequest, options?: ConfigurationOptions): Promise<BillingWallet> {
        return this.api.createCreditWallet(param.orgId, param.buyerId, param.request,  options).toPromise();
    }

    /**
     * delete a wallet of the buyer, if it\'s a payment method, sync to payment provider too.
     * delete buyer wallet
     * @param param the request object
     */
    public deleteBuyerWalletWithHttpInfo(param: BuyerApiDeleteBuyerWalletRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.deleteBuyerWalletWithHttpInfo(param.orgId, param.buyerId, param.walletId,  options).toPromise();
    }

    /**
     * delete a wallet of the buyer, if it\'s a payment method, sync to payment provider too.
     * delete buyer wallet
     * @param param the request object
     */
    public deleteBuyerWallet(param: BuyerApiDeleteBuyerWalletRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.deleteBuyerWallet(param.orgId, param.buyerId, param.walletId,  options).toPromise();
    }

    /**
     * get buyer by the given organization and buyer id.
     * get buyer
     * @param param the request object
     */
    public getBuyerWithHttpInfo(param: BuyerApiGetBuyerRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityBuyer>> {
        return this.api.getBuyerWithHttpInfo(param.orgId, param.buyerId,  options).toPromise();
    }

    /**
     * get buyer by the given organization and buyer id.
     * get buyer
     * @param param the request object
     */
    public getBuyer(param: BuyerApiGetBuyerRequest, options?: ConfigurationOptions): Promise<IdentityBuyer> {
        return this.api.getBuyer(param.orgId, param.buyerId,  options).toPromise();
    }

    /**
     * list all wallets of a buyer.
     * list buyer\'s wallets
     * @param param the request object
     */
    public listBuyerWalletsWithHttpInfo(param: BuyerApiListBuyerWalletsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<BillingWallet>>> {
        return this.api.listBuyerWalletsWithHttpInfo(param.orgId, param.buyerId,  options).toPromise();
    }

    /**
     * list all wallets of a buyer.
     * list buyer\'s wallets
     * @param param the request object
     */
    public listBuyerWallets(param: BuyerApiListBuyerWalletsRequest, options?: ConfigurationOptions): Promise<Array<BillingWallet>> {
        return this.api.listBuyerWallets(param.orgId, param.buyerId,  options).toPromise();
    }

    /**
     * List buyers under the given organization with pagination and optional filters. NOTE: limit defaults to 1000 — always pass one. Use QueryBuyers when you need to select fields, sort, or read fewer than a page.
     * list buyers
     * @param param the request object
     */
    public listBuyersWithHttpInfo(param: BuyerApiListBuyersRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<IdentityBuyer>>> {
        return this.api.listBuyersWithHttpInfo(param.orgId, param.partner, param.emailDomain, param.awsAccountId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List buyers under the given organization with pagination and optional filters. NOTE: limit defaults to 1000 — always pass one. Use QueryBuyers when you need to select fields, sort, or read fewer than a page.
     * list buyers
     * @param param the request object
     */
    public listBuyers(param: BuyerApiListBuyersRequest, options?: ConfigurationOptions): Promise<Array<IdentityBuyer>> {
        return this.api.listBuyers(param.orgId, param.partner, param.emailDomain, param.awsAccountId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Query buyers with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query buyers
     * @param param the request object
     */
    public queryBuyersWithHttpInfo(param: BuyerApiQueryBuyersRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseOrmIdentityBuyer>> {
        return this.api.queryBuyersWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * Query buyers with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query buyers
     * @param param the request object
     */
    public queryBuyers(param: BuyerApiQueryBuyersRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseOrmIdentityBuyer> {
        return this.api.queryBuyers(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * set a payment method wallet as buyer\'s default wallet.
     * set buyer default wallet
     * @param param the request object
     */
    public setBuyerDefaultWalletWithHttpInfo(param: BuyerApiSetBuyerDefaultWalletRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityBuyer>> {
        return this.api.setBuyerDefaultWalletWithHttpInfo(param.orgId, param.buyerId, param.walletId,  options).toPromise();
    }

    /**
     * set a payment method wallet as buyer\'s default wallet.
     * set buyer default wallet
     * @param param the request object
     */
    public setBuyerDefaultWallet(param: BuyerApiSetBuyerDefaultWalletRequest, options?: ConfigurationOptions): Promise<IdentityBuyer> {
        return this.api.setBuyerDefaultWallet(param.orgId, param.buyerId, param.walletId,  options).toPromise();
    }

    /**
     * update buyer by the given organization and buyer id.
     * update buyer
     * @param param the request object
     */
    public updateBuyerWithHttpInfo(param: BuyerApiUpdateBuyerRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityBuyer>> {
        return this.api.updateBuyerWithHttpInfo(param.orgId, param.buyerId, param.data,  options).toPromise();
    }

    /**
     * update buyer by the given organization and buyer id.
     * update buyer
     * @param param the request object
     */
    public updateBuyer(param: BuyerApiUpdateBuyerRequest, options?: ConfigurationOptions): Promise<IdentityBuyer> {
        return this.api.updateBuyer(param.orgId, param.buyerId, param.data,  options).toPromise();
    }

    /**
     * update startTime or expireTime of the wallet.
     * update credit wallet
     * @param param the request object
     */
    public updateCreditWalletWithHttpInfo(param: BuyerApiUpdateCreditWalletRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingWallet>> {
        return this.api.updateCreditWalletWithHttpInfo(param.orgId, param.buyerId, param.walletId, param.request,  options).toPromise();
    }

    /**
     * update startTime or expireTime of the wallet.
     * update credit wallet
     * @param param the request object
     */
    public updateCreditWallet(param: BuyerApiUpdateCreditWalletRequest, options?: ConfigurationOptions): Promise<BillingWallet> {
        return this.api.updateCreditWallet(param.orgId, param.buyerId, param.walletId, param.request,  options).toPromise();
    }

}

import { ObservableContactApi } from "./ObservableAPI";
import { ContactApiRequestFactory, ContactApiResponseProcessor} from "../apis/ContactApi";

export interface ContactApiAddContactToBuyerRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiaddContactToBuyer
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiaddContactToBuyer
     */
    buyerId: string
    /**
     * Contact ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiaddContactToBuyer
     */
    contactId: string
}

export interface ContactApiAddContactToOfferRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiaddContactToOffer
     */
    orgId: string
    /**
     * Contact ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiaddContactToOffer
     */
    contactId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiaddContactToOffer
     */
    offerId: string
}

export interface ContactApiBatchCreateContactsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApibatchCreateContacts
     */
    orgId: string
    /**
     * RequestBody
     * @type Array&lt;IdentityContact&gt;
     * @memberof ContactApibatchCreateContacts
     */
    data: Array<IdentityContact>
}

export interface ContactApiCreateContactRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApicreateContact
     */
    orgId: string
    /**
     * RequestBody
     * @type IdentityContact
     * @memberof ContactApicreateContact
     */
    data: IdentityContact
}

export interface ContactApiGetContactRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApigetContact
     */
    orgId: string
    /**
     * Contact ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApigetContact
     */
    contactId: string
}

export interface ContactApiListContactsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApilistContacts
     */
    orgId: string
    /**
     * Comma-separated list of contact IDs to fetch specific contacts, up to 100 IDs
     * Defaults to: undefined
     * @type string
     * @memberof ContactApilistContacts
     */
    contactIds?: string
    /**
     * Email domain to filter contacts
     * Defaults to: undefined
     * @type string
     * @memberof ContactApilistContacts
     */
    emailDomain?: string
    /**
     * Keyword to search contacts by name or email, at most 100 bytes
     * Defaults to: undefined
     * @type string
     * @memberof ContactApilistContacts
     */
    keyword?: string
    /**
     * List pagination size, default 1000, max value is 1000 (ignored when contactIds is provided)
     * Defaults to: undefined
     * @type number
     * @memberof ContactApilistContacts
     */
    limit?: number
    /**
     * List pagination offset, default 0 (ignored when contactIds is provided)
     * Defaults to: undefined
     * @type number
     * @memberof ContactApilistContacts
     */
    offset?: number
}

export interface ContactApiQueryContactsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiqueryContacts
     */
    orgId: string
    /**
     * Number of items per page (default 10, max 1000)
     * Defaults to: undefined
     * @type number
     * @memberof ContactApiqueryContacts
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof ContactApiqueryContacts
     */
    pageNumber?: number
    /**
     * Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiqueryContacts
     */
    qs?: string
    /**
     * Filter expression in the format specified by qs param. Numeric comparisons (&gt;, &gt;&#x3D;, &lt;, &lt;&#x3D;, between) on a numeric field are compared as numbers whether the value is sent as a JSON number or as a string.
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiqueryContacts
     */
    q?: string
    /**
     * Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;). Use \&#39;json\&#39; to set type&#x3D;numeric and nullsLast, which the \&#39;simple\&#39; style cannot express.
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiqueryContacts
     */
    ss?: string
    /**
     * Sort expression in the format specified by ss param. With ss&#x3D;json this is a list of objects carrying field, direction (ASC or DESC), type (numeric, timestamp or text) and nullsLast; see this operation\&#39;s description for a worked example.
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiqueryContacts
     */
    s?: string
}

export interface ContactApiRemoveContactFromBuyerRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiremoveContactFromBuyer
     */
    orgId: string
    /**
     * Buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiremoveContactFromBuyer
     */
    buyerId: string
    /**
     * Contact ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiremoveContactFromBuyer
     */
    contactId: string
}

export interface ContactApiRemoveContactFromOfferRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiremoveContactFromOffer
     */
    orgId: string
    /**
     * Contact ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiremoveContactFromOffer
     */
    contactId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiremoveContactFromOffer
     */
    offerId: string
}

export interface ContactApiUpdateContactRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiupdateContact
     */
    orgId: string
    /**
     * Contact ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiupdateContact
     */
    contactId: string
    /**
     * Request Body
     * @type IdentityContact
     * @memberof ContactApiupdateContact
     */
    data: IdentityContact
}

export interface ContactApiUpdateContactTagsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiupdateContactTags
     */
    orgId: string
    /**
     * Contact ID
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiupdateContactTags
     */
    contactId: string
    /**
     * Request Body
     * @type UpdateContactTagsRequest
     * @memberof ContactApiupdateContactTags
     */
    data: UpdateContactTagsRequest
}

export class ObjectContactApi {
    private api: ObservableContactApi

    public constructor(configuration: Configuration, requestFactory?: ContactApiRequestFactory, responseProcessor?: ContactApiResponseProcessor) {
        this.api = new ObservableContactApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * add contact to buyer by the given organization, buyer id and contact id.
     * add contact to buyer
     * @param param the request object
     */
    public addContactToBuyerWithHttpInfo(param: ContactApiAddContactToBuyerRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityBuyer>> {
        return this.api.addContactToBuyerWithHttpInfo(param.orgId, param.buyerId, param.contactId,  options).toPromise();
    }

    /**
     * add contact to buyer by the given organization, buyer id and contact id.
     * add contact to buyer
     * @param param the request object
     */
    public addContactToBuyer(param: ContactApiAddContactToBuyerRequest, options?: ConfigurationOptions): Promise<IdentityBuyer> {
        return this.api.addContactToBuyer(param.orgId, param.buyerId, param.contactId,  options).toPromise();
    }

    /**
     * Add the contact to the offer\'s contacts. Both the offer and the contact must exist in the organization. Adding a contact that is already on the offer changes nothing.
     * add contact to offer
     * @param param the request object
     */
    public addContactToOfferWithHttpInfo(param: ContactApiAddContactToOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.addContactToOfferWithHttpInfo(param.orgId, param.contactId, param.offerId,  options).toPromise();
    }

    /**
     * Add the contact to the offer\'s contacts. Both the offer and the contact must exist in the organization. Adding a contact that is already on the offer changes nothing.
     * add contact to offer
     * @param param the request object
     */
    public addContactToOffer(param: ContactApiAddContactToOfferRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.addContactToOffer(param.orgId, param.contactId, param.offerId,  options).toPromise();
    }

    /**
     * Create up to 100 contacts under the given organization. Every contact needs an emailAddress; more than 100 contacts, or a contact without an emailAddress, returns 400. If an email address already exists, return the existing contact. Contacts are created one at a time in order, so a contact without an emailAddress or an error partway through leaves the contacts before it created.
     * batch create contacts
     * @param param the request object
     */
    public batchCreateContactsWithHttpInfo(param: ContactApiBatchCreateContactsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<Array<IdentityContact>>>> {
        return this.api.batchCreateContactsWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create up to 100 contacts under the given organization. Every contact needs an emailAddress; more than 100 contacts, or a contact without an emailAddress, returns 400. If an email address already exists, return the existing contact. Contacts are created one at a time in order, so a contact without an emailAddress or an error partway through leaves the contacts before it created.
     * batch create contacts
     * @param param the request object
     */
    public batchCreateContacts(param: ContactApiBatchCreateContactsRequest, options?: ConfigurationOptions): Promise<Array<Array<IdentityContact>>> {
        return this.api.batchCreateContacts(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a contact under the given organization. emailAddress is required (400 without it) and is stored in lower case. If the email address already exists, return the existing contact.
     * create contact
     * @param param the request object
     */
    public createContactWithHttpInfo(param: ContactApiCreateContactRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityContact>> {
        return this.api.createContactWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a contact under the given organization. emailAddress is required (400 without it) and is stored in lower case. If the email address already exists, return the existing contact.
     * create contact
     * @param param the request object
     */
    public createContact(param: ContactApiCreateContactRequest, options?: ConfigurationOptions): Promise<IdentityContact> {
        return this.api.createContact(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Get the Contact by the given contact ID.
     * get contact
     * @param param the request object
     */
    public getContactWithHttpInfo(param: ContactApiGetContactRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityContact>> {
        return this.api.getContactWithHttpInfo(param.orgId, param.contactId,  options).toPromise();
    }

    /**
     * Get the Contact by the given contact ID.
     * get contact
     * @param param the request object
     */
    public getContact(param: ContactApiGetContactRequest, options?: ConfigurationOptions): Promise<IdentityContact> {
        return this.api.getContact(param.orgId, param.contactId,  options).toPromise();
    }

    /**
     * List all contacts under the given organization. If contactIds parameter is provided, return only those specific contacts. Results come back in no particular order and this operation takes no sort parameter, so it cannot answer \"top N by ...\" questions; QueryContacts covers ordering, numeric comparisons, and the co-sell metric fields such as open pipeline.
     * list contacts
     * @param param the request object
     */
    public listContactsWithHttpInfo(param: ContactApiListContactsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<IdentityContact>>> {
        return this.api.listContactsWithHttpInfo(param.orgId, param.contactIds, param.emailDomain, param.keyword, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List all contacts under the given organization. If contactIds parameter is provided, return only those specific contacts. Results come back in no particular order and this operation takes no sort parameter, so it cannot answer \"top N by ...\" questions; QueryContacts covers ordering, numeric comparisons, and the co-sell metric fields such as open pipeline.
     * list contacts
     * @param param the request object
     */
    public listContacts(param: ContactApiListContactsRequest, options?: ConfigurationOptions): Promise<Array<IdentityContact>> {
        return this.api.listContacts(param.orgId, param.contactIds, param.emailDomain, param.keyword, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Query contacts with filtering, sorting, and pagination using the CRUD query language. Use it to rank or narrow contacts by a stored value, such as the top 10 AWS sales reps by open pipeline. Filtering and sorting are applied across the whole result set before pagination, so page 1 holds the global top N. Filters go in q, with qs=json selecting a tree of {\"operator\",\"field\",\"value\"} nodes combined by and/or; operators include =, !=, >, >=, <, <=, between, in, like, ilike, contains, exists and is_null. Sorts go in s, with ss=json selecting [{\"field\":\"...\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}]. Set type=numeric when ordering by a number, so 1000000 orders above 72000, and nullsLast=true so contacts with no value for that field collect at the end in both directions. Set type=numeric only on a field that holds numbers: a numeric sort over text values is rejected with an invalid-input-syntax error, so order text fields with the default type=text. Cloud partner reps carry co-sell metrics under info.cosellPartnerMetrics: accountCount, inboundReferralCount, outboundReferralCount, closedWonCount, closedLostCount, successRate (win rate from 0 to 100), lastActiveTime, managedDomains, industries, plus pipeline and closedWonAmount. Those last two are objects keyed by currency, so address one currency per query, as in info.cosellPartnerMetrics.pipeline.USD; a contact whose pipeline is held in another currency will not match. A cloud partner rep is identified by the tags array, which carries \"partner\" together with one of \"aws\", \"azure\" or \"gcp\". The console\'s Cloud Contacts view narrows further to reps holding a cloud-provider email address, so include that clause to reproduce the same set of rows it shows. Worked example for the top 10 AWS reps by open pipeline: qs=json, q={\"operator\":\"and\",\"args\":[{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"partner\"},{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"aws\"},{\"operator\":\"ilike\",\"field\":\"email_address\",\"value\":\"@amazon.\"}]}, ss=json, s=[{\"field\":\"info.cosellPartnerMetrics.pipeline.USD\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}], page_size=10. ListContacts looks contacts up by keyword, email domain, or explicit IDs and returns them without ordering; ordering and the metric fields described above are available on this operation.
     * query contacts
     * @param param the request object
     */
    public queryContactsWithHttpInfo(param: ContactApiQueryContactsRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseOrmIdentityContact>> {
        return this.api.queryContactsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.qs, param.q, param.ss, param.s,  options).toPromise();
    }

    /**
     * Query contacts with filtering, sorting, and pagination using the CRUD query language. Use it to rank or narrow contacts by a stored value, such as the top 10 AWS sales reps by open pipeline. Filtering and sorting are applied across the whole result set before pagination, so page 1 holds the global top N. Filters go in q, with qs=json selecting a tree of {\"operator\",\"field\",\"value\"} nodes combined by and/or; operators include =, !=, >, >=, <, <=, between, in, like, ilike, contains, exists and is_null. Sorts go in s, with ss=json selecting [{\"field\":\"...\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}]. Set type=numeric when ordering by a number, so 1000000 orders above 72000, and nullsLast=true so contacts with no value for that field collect at the end in both directions. Set type=numeric only on a field that holds numbers: a numeric sort over text values is rejected with an invalid-input-syntax error, so order text fields with the default type=text. Cloud partner reps carry co-sell metrics under info.cosellPartnerMetrics: accountCount, inboundReferralCount, outboundReferralCount, closedWonCount, closedLostCount, successRate (win rate from 0 to 100), lastActiveTime, managedDomains, industries, plus pipeline and closedWonAmount. Those last two are objects keyed by currency, so address one currency per query, as in info.cosellPartnerMetrics.pipeline.USD; a contact whose pipeline is held in another currency will not match. A cloud partner rep is identified by the tags array, which carries \"partner\" together with one of \"aws\", \"azure\" or \"gcp\". The console\'s Cloud Contacts view narrows further to reps holding a cloud-provider email address, so include that clause to reproduce the same set of rows it shows. Worked example for the top 10 AWS reps by open pipeline: qs=json, q={\"operator\":\"and\",\"args\":[{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"partner\"},{\"operator\":\"contains\",\"field\":\"tags\",\"value\":\"aws\"},{\"operator\":\"ilike\",\"field\":\"email_address\",\"value\":\"@amazon.\"}]}, ss=json, s=[{\"field\":\"info.cosellPartnerMetrics.pipeline.USD\",\"direction\":\"DESC\",\"type\":\"numeric\",\"nullsLast\":true}], page_size=10. ListContacts looks contacts up by keyword, email domain, or explicit IDs and returns them without ordering; ordering and the metric fields described above are available on this operation.
     * query contacts
     * @param param the request object
     */
    public queryContacts(param: ContactApiQueryContactsRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseOrmIdentityContact> {
        return this.api.queryContacts(param.orgId, param.pageSize, param.pageNumber, param.qs, param.q, param.ss, param.s,  options).toPromise();
    }

    /**
     * remove contact from buyer by the given organization, buyer id and contact id.
     * remove contact from buyer
     * @param param the request object
     */
    public removeContactFromBuyerWithHttpInfo(param: ContactApiRemoveContactFromBuyerRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.removeContactFromBuyerWithHttpInfo(param.orgId, param.buyerId, param.contactId,  options).toPromise();
    }

    /**
     * remove contact from buyer by the given organization, buyer id and contact id.
     * remove contact from buyer
     * @param param the request object
     */
    public removeContactFromBuyer(param: ContactApiRemoveContactFromBuyerRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.removeContactFromBuyer(param.orgId, param.buyerId, param.contactId,  options).toPromise();
    }

    /**
     * remove contact from offer by given organization, offer id and contact id.
     * remove contact from offer
     * @param param the request object
     */
    public removeContactFromOfferWithHttpInfo(param: ContactApiRemoveContactFromOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.removeContactFromOfferWithHttpInfo(param.orgId, param.contactId, param.offerId,  options).toPromise();
    }

    /**
     * remove contact from offer by given organization, offer id and contact id.
     * remove contact from offer
     * @param param the request object
     */
    public removeContactFromOffer(param: ContactApiRemoveContactFromOfferRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.removeContactFromOffer(param.orgId, param.contactId, param.offerId,  options).toPromise();
    }

    /**
     * Update the contact for the given organization and contact ID. This endpoint supports partial updates. Only the fields provided in the request body will be updated. To clear a field, provide it with an empty value.
     * update contact
     * @param param the request object
     */
    public updateContactWithHttpInfo(param: ContactApiUpdateContactRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityContact>> {
        return this.api.updateContactWithHttpInfo(param.orgId, param.contactId, param.data,  options).toPromise();
    }

    /**
     * Update the contact for the given organization and contact ID. This endpoint supports partial updates. Only the fields provided in the request body will be updated. To clear a field, provide it with an empty value.
     * update contact
     * @param param the request object
     */
    public updateContact(param: ContactApiUpdateContactRequest, options?: ConfigurationOptions): Promise<IdentityContact> {
        return this.api.updateContact(param.orgId, param.contactId, param.data,  options).toPromise();
    }

    /**
     * Update the tags for a contact. Tags must be alphabetic strings, max 10 characters each, max 5 tags total.
     * update contact tags
     * @param param the request object
     */
    public updateContactTagsWithHttpInfo(param: ContactApiUpdateContactTagsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<string>>> {
        return this.api.updateContactTagsWithHttpInfo(param.orgId, param.contactId, param.data,  options).toPromise();
    }

    /**
     * Update the tags for a contact. Tags must be alphabetic strings, max 10 characters each, max 5 tags total.
     * update contact tags
     * @param param the request object
     */
    public updateContactTags(param: ContactApiUpdateContactTagsRequest, options?: ConfigurationOptions): Promise<Array<string>> {
        return this.api.updateContactTags(param.orgId, param.contactId, param.data,  options).toPromise();
    }

}

import { ObservableCosellApi } from "./ObservableAPI";
import { CosellApiRequestFactory, CosellApiResponseProcessor} from "../apis/CosellApi";

export interface CosellApiAcceptLeadRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiacceptLead
     */
    orgId: string
    /**
     * Co-sell Lead ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiacceptLead
     */
    leadId: string
}

export interface CosellApiAzureInvitePartnerCollaborationRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiazureInvitePartnerCollaboration
     */
    orgId: string
    /**
     * Cosell Referral ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiazureInvitePartnerCollaboration
     */
    referralId: string
    /**
     * Invite partner collaboration request
     * @type InvitePartnerCollaborationRequest
     * @memberof CosellApiazureInvitePartnerCollaboration
     */
    data: InvitePartnerCollaborationRequest
}

export interface CosellApiAzureMicrosoftSolutionLookupRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiazureMicrosoftSolutionLookup
     */
    orgId: string
    /**
     * Search term for Microsoft solution lookup
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiazureMicrosoftSolutionLookup
     */
    searchTerm: string
}

export interface CosellApiAzureThirdPartySolutionLookupRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiazureThirdPartySolutionLookup
     */
    orgId: string
    /**
     * Search term for third-party solution lookup
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiazureThirdPartySolutionLookup
     */
    searchTerm: string
}

export interface CosellApiBatchCreateCosellReferralsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApibatchCreateCosellReferrals
     */
    orgId: string
    /**
     * Batch create request
     * @type SharedBatchCreateCosellReferralsRequest
     * @memberof CosellApibatchCreateCosellReferrals
     */
    data: SharedBatchCreateCosellReferralsRequest
}

export interface CosellApiBatchPreviewCosellReferralsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApibatchPreviewCosellReferrals
     */
    orgId: string
    /**
     * Batch preview request
     * @type StructsBatchPreviewCosellReferralsRequest
     * @memberof CosellApibatchPreviewCosellReferrals
     */
    data: StructsBatchPreviewCosellReferralsRequest
}

export interface CosellApiCreateCosellReferralRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApicreateCosellReferral
     */
    orgId: string
    /**
     * Cosell referral to create
     * @type OrmCosellReferral
     * @memberof CosellApicreateCosellReferral
     */
    data: OrmCosellReferral
    /**
     * Force creation in DB regardless of cloud partner submission result
     * Defaults to: undefined
     * @type boolean
     * @memberof CosellApicreateCosellReferral
     */
    forceCreate?: boolean
}

export interface CosellApiGetCosellDashboardRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellDashboard
     */
    orgId: string
    /**
     * Optional contact ID to filter referrals (legacy mode)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellDashboard
     */
    contactId?: string
    /**
     * Dashboard page: performance (default), actions, logs
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellDashboard
     */
    page?: string
    /**
     * Time period: 7d, 30d (default), quarter, year
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellDashboard
     */
    period?: string
    /**
     * Bypass cache and force fresh data
     * Defaults to: undefined
     * @type boolean
     * @memberof CosellApigetCosellDashboard
     */
    nocache?: boolean
    /**
     * Filter by cosell action type (logs page only, e.g. AutoCreate)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellDashboard
     */
    action?: string
    /**
     * Filter by cloud partner (logs page only, e.g. AWS)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellDashboard
     */
    partner?: string
    /**
     * Filter by Temporal execution status (logs page only). One of: Running, Completed, Failed, Canceled, Terminated, ContinuedAsNew, TimedOut.
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellDashboard
     */
    status?: string
    /**
     * Search referrals by name, external ID, or UUID (logs page only)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellDashboard
     */
    search?: string
    /**
     * Pagination cursor for the logs page; echo the token from the previous response to fetch the next page
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellDashboard
     */
    offsetToken?: string
    /**
     * Page size (logs page only). 1–100, default 50.
     * Defaults to: undefined
     * @type number
     * @memberof CosellApigetCosellDashboard
     */
    pageSize?: number
}

export interface CosellApiGetCosellReferralRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellReferral
     */
    orgId: string
    /**
     * Cosell Referral ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetCosellReferral
     */
    referralId: string
}

export interface CosellApiGetLeadRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetLead
     */
    orgId: string
    /**
     * Co-sell Lead ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetLead
     */
    leadId: string
}

export interface CosellApiGetPartnerContactsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetPartnerContacts
     */
    orgId: string
    /**
     * Domain of the buyer company to look up
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetPartnerContacts
     */
    companyDomain: string
}

export interface CosellApiGetReferralFundingRecommendationRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetReferralFundingRecommendation
     */
    orgId: string
    /**
     * Co-sell Referral ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetReferralFundingRecommendation
     */
    referralId: string
    /**
     * Funding card to run, from availableCards; defaults to the funding overview
     * Defaults to: undefined
     * @type string
     * @memberof CosellApigetReferralFundingRecommendation
     */
    triggerId?: string
}

export interface CosellApiListCosellReferralsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistCosellReferrals
     */
    orgId: string
    /**
     * Number of items per page (default 10, max 100)
     * Defaults to: undefined
     * @type number
     * @memberof CosellApilistCosellReferrals
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof CosellApilistCosellReferrals
     */
    pageNumber?: number
    /**
     * Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistCosellReferrals
     */
    qs?: string
    /**
     * Filter expression in the format specified by qs param
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistCosellReferrals
     */
    q?: string
    /**
     * Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistCosellReferrals
     */
    ss?: string
    /**
     * Sort expression in the format specified by ss param
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistCosellReferrals
     */
    s?: string
    /**
     * Comma-separated columns and JSON paths to return (default all), e.g. id,name,status,metaInfo.partnerOps
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistCosellReferrals
     */
    fields?: string
    /**
     * Keep AWS referrals whose ACE engagement score is one of these values
     * Defaults to: undefined
     * @type Array&lt;&#39;High&#39; | &#39;Medium&#39; | &#39;Low&#39;&gt;
     * @memberof CosellApilistCosellReferrals
     */
    engagementScore?: Array<'High' | 'Medium' | 'Low'>
    /**
     * Keep AWS referrals whose ACE opportunity quality score is at least this value (0-100)
     * Minimum: 0
     * Maximum: 100
     * Defaults to: undefined
     * @type number
     * @memberof CosellApilistCosellReferrals
     */
    qualityScoreMin?: number
}

export interface CosellApiListLeadsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistLeads
     */
    orgId: string
    /**
     * Filter by invitation status: PENDING, ACCEPTED, REJECTED, EXPIRED
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistLeads
     */
    invitationStatus?: string
    /**
     * Filter by qualification status (free text, e.g. Open, Research, Qualified, Disqualified)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistLeads
     */
    qualificationStatus?: string
    /**
     * Filter by derived unified status
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistLeads
     */
    status?: string
    /**
     * Filter by the linked Salesforce Opportunity id (used by the Salesforce app\&#39;s Opportunity-related lead panel)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistLeads
     */
    salesforceOpportunityId?: string
    /**
     * Filter by Salesforce Account: matches either the Account a lead was enriched FROM or the Account it is linked TO through CRM linkage. Used by the widget\&#39;s Leads section on an Account or an Opportunity.
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistLeads
     */
    salesforceAccountId?: string
    /**
     * Filter by the HubSpot Company a lead was enriched FROM. With hubspotDealId, matches either — the HubSpot deal card\&#39;s leads.
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistLeads
     */
    hubspotCompanyId?: string
    /**
     * Filter by the HubSpot Deal a lead is linked TO. With hubspotCompanyId, matches either.
     * Defaults to: undefined
     * @type string
     * @memberof CosellApilistLeads
     */
    hubspotDealId?: string
    /**
     * Pagination offset (default 0)
     * Defaults to: undefined
     * @type number
     * @memberof CosellApilistLeads
     */
    offset?: number
    /**
     * Page size, 1-200 (default 50)
     * Defaults to: undefined
     * @type number
     * @memberof CosellApilistLeads
     */
    limit?: number
}

export interface CosellApiPredictReferralQualityScoreRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApipredictReferralQualityScore
     */
    orgId: string
    /**
     * AWS ACE opportunity draft to score
     * @type StructsPredictQualityScoreRequest
     * @memberof CosellApipredictReferralQualityScore
     */
    data: StructsPredictQualityScoreRequest
}

export interface CosellApiProposeCosellReferralUpdateRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiproposeCosellReferralUpdate
     */
    orgId: string
    /**
     * Referral ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiproposeCosellReferralUpdate
     */
    referralId: string
    /**
     * The proposal or outcome
     * @type ProposeCosellReferralUpdateRequest
     * @memberof CosellApiproposeCosellReferralUpdate
     */
    data: ProposeCosellReferralUpdateRequest
}

export interface CosellApiSearchPartnerConnectionsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApisearchPartnerConnections
     */
    orgId: string
    /**
     * Search query (partner name)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApisearchPartnerConnections
     */
    query: string
    /**
     * Maximum results (default 20, max 100)
     * Defaults to: undefined
     * @type number
     * @memberof CosellApisearchPartnerConnections
     */
    limit?: number
}

export interface CosellApiSyncSingleReferralRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApisyncSingleReferral
     */
    orgId: string
    /**
     * Cosell Referral ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApisyncSingleReferral
     */
    referralId: string
    /**
     * Sync direction: INBOUND or OUTBOUND (default INBOUND)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApisyncSingleReferral
     */
    direction?: string
}

export interface CosellApiUpdateCosellReferralRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiupdateCosellReferral
     */
    orgId: string
    /**
     * Cosell Referral ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiupdateCosellReferral
     */
    referralId: string
    /**
     * Cosell referral update data
     * @type OrmCosellReferral
     * @memberof CosellApiupdateCosellReferral
     */
    data: OrmCosellReferral
    /**
     * When true, persist ONLY the CRM-linkage fields (salesforceOpportunityId / salesforceAccountId / hubspotDealId / dynamics365OpportunityId) and skip the partner update validator and outbound sync. The body\&#39;s partner-opportunity content is ignored. Use this for an account/opportunity match that must link even when the referral\&#39;s partner-opp would otherwise fail validation (e.g. an AWS referral at Committed stage still carrying solution \\
     * Defaults to: undefined
     * @type boolean
     * @memberof CosellApiupdateCosellReferral
     */
    isLinkageUpdate?: boolean
    /**
     * AWS and AZURE. Merge the body onto the stored referral, so it does not replace the whole record: omitted fields keep their stored values. The body must still set partner to AWS or AZURE. AI agents (an org OAuth app token through the Suger MCP server) can merge AWS referrals only. See the endpoint description for the full merge contract, its exceptions, and the cases that return 400.
     * Defaults to: undefined
     * @type boolean
     * @memberof CosellApiupdateCosellReferral
     */
    merge?: boolean
    /**
     * AI agents only, AWS: the id of the skill the update follows (e.g. referral-repair), recorded in the referral\&#39;s agent history and counted toward that skill\&#39;s 3-try limit. Ignored for other callers.
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiupdateCosellReferral
     */
    agentSkillId?: string
    /**
     * AI agents only, AWS: the agent run the update belongs to, recorded in the referral\&#39;s agent history. Set by Suger\&#39;s own agent. Ignored for other callers.
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiupdateCosellReferral
     */
    agentRunId?: string
}

export interface CosellApiValidateReferralRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApivalidateReferral
     */
    orgId: string
    /**
     * Validation request
     * @type StructsValidateReferralRequest
     * @memberof CosellApivalidateReferral
     */
    body: StructsValidateReferralRequest
}

export class ObjectCosellApi {
    private api: ObservableCosellApi

    public constructor(configuration: Configuration, requestFactory?: CosellApiRequestFactory, responseProcessor?: CosellApiResponseProcessor) {
        this.api = new ObservableCosellApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Accept a PENDING AWS Partner Central lead invitation for this organization, which starts the outbound sync that records the acceptance with AWS. Returns the operation details for that run. The lead must still be PENDING: any other invitation status returns 400 naming the status it is in, since an accepted, rejected or expired invitation cannot be accepted again. Accepting does not qualify the lead or convert it into an opportunity, and sends nothing to the customer.
     * Accept a co-sell lead invitation
     * @param param the request object
     */
    public acceptLeadWithHttpInfo(param: CosellApiAcceptLeadRequest, options?: ConfigurationOptions): Promise<HttpInfo<OperationExecutionDetails>> {
        return this.api.acceptLeadWithHttpInfo(param.orgId, param.leadId,  options).toPromise();
    }

    /**
     * Accept a PENDING AWS Partner Central lead invitation for this organization, which starts the outbound sync that records the acceptance with AWS. Returns the operation details for that run. The lead must still be PENDING: any other invitation status returns 400 naming the status it is in, since an accepted, rejected or expired invitation cannot be accepted again. Accepting does not qualify the lead or convert it into an opportunity, and sends nothing to the customer.
     * Accept a co-sell lead invitation
     * @param param the request object
     */
    public acceptLead(param: CosellApiAcceptLeadRequest, options?: ConfigurationOptions): Promise<OperationExecutionDetails> {
        return this.api.acceptLead(param.orgId, param.leadId,  options).toPromise();
    }

    /**
     * Send a collaboration invitation to another Microsoft partner on an existing Azure co-sell referral. This is part of Azure Partner Center\'s multi-partner co-sell flow and has no AWS / GCP equivalent.  Preconditions (handler will reject otherwise): the referral must already exist in Partner Center (has a non-empty `engagementId`), must be Outgoing (originated by your org), must not be Closed, and the invited partner must not be the owner or already invited.  Side effect: calls Microsoft Partner Center API. The invited partner will see the referral on their side and can accept / decline.  Use this when: user explicitly wants to invite another partner onto an Azure referral. Do NOT use for AWS or GCP referrals — those use different mechanisms.
     * Invite a partner to collaborate on an Azure referral (Azure only)
     * @param param the request object
     */
    public azureInvitePartnerCollaborationWithHttpInfo(param: CosellApiAzureInvitePartnerCollaborationRequest, options?: ConfigurationOptions): Promise<HttpInfo<any>> {
        return this.api.azureInvitePartnerCollaborationWithHttpInfo(param.orgId, param.referralId, param.data,  options).toPromise();
    }

    /**
     * Send a collaboration invitation to another Microsoft partner on an existing Azure co-sell referral. This is part of Azure Partner Center\'s multi-partner co-sell flow and has no AWS / GCP equivalent.  Preconditions (handler will reject otherwise): the referral must already exist in Partner Center (has a non-empty `engagementId`), must be Outgoing (originated by your org), must not be Closed, and the invited partner must not be the owner or already invited.  Side effect: calls Microsoft Partner Center API. The invited partner will see the referral on their side and can accept / decline.  Use this when: user explicitly wants to invite another partner onto an Azure referral. Do NOT use for AWS or GCP referrals — those use different mechanisms.
     * Invite a partner to collaborate on an Azure referral (Azure only)
     * @param param the request object
     */
    public azureInvitePartnerCollaboration(param: CosellApiAzureInvitePartnerCollaborationRequest, options?: ConfigurationOptions): Promise<any> {
        return this.api.azureInvitePartnerCollaboration(param.orgId, param.referralId, param.data,  options).toPromise();
    }

    /**
     * Search Microsoft\'s own products (Azure, Microsoft 365, Dynamics and the rest of the first-party catalog) by name and return the matches, each with the product identifier, name, publisher and price-list id.  Use it to turn a product name a person used (\"Azure Kubernetes Service\") into the identifier an Azure co-sell referral needs. An Azure referral requires at least one entry under `details.requirements.solutions`, and the id in that entry comes from here — it is a Microsoft catalog identifier that cannot be guessed or composed. Search first, pick the match, then pass its id to CreateCosellReferral.  This searches Microsoft\'s first-party catalog. For a solution published by another company, use AzureThirdPartySolutionLookup. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing; an organization with no Azure connection cannot use it. Returns at most 50 matches, so search a distinctive part of the name.
     * Search Microsoft first-party products for an Azure co-sell
     * @param param the request object
     */
    public azureMicrosoftSolutionLookupWithHttpInfo(param: CosellApiAzureMicrosoftSolutionLookupRequest, options?: ConfigurationOptions): Promise<HttpInfo<MicrosoftSolutionLookupResponse>> {
        return this.api.azureMicrosoftSolutionLookupWithHttpInfo(param.orgId, param.searchTerm,  options).toPromise();
    }

    /**
     * Search Microsoft\'s own products (Azure, Microsoft 365, Dynamics and the rest of the first-party catalog) by name and return the matches, each with the product identifier, name, publisher and price-list id.  Use it to turn a product name a person used (\"Azure Kubernetes Service\") into the identifier an Azure co-sell referral needs. An Azure referral requires at least one entry under `details.requirements.solutions`, and the id in that entry comes from here — it is a Microsoft catalog identifier that cannot be guessed or composed. Search first, pick the match, then pass its id to CreateCosellReferral.  This searches Microsoft\'s first-party catalog. For a solution published by another company, use AzureThirdPartySolutionLookup. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing; an organization with no Azure connection cannot use it. Returns at most 50 matches, so search a distinctive part of the name.
     * Search Microsoft first-party products for an Azure co-sell
     * @param param the request object
     */
    public azureMicrosoftSolutionLookup(param: CosellApiAzureMicrosoftSolutionLookupRequest, options?: ConfigurationOptions): Promise<MicrosoftSolutionLookupResponse> {
        return this.api.azureMicrosoftSolutionLookup(param.orgId, param.searchTerm,  options).toPromise();
    }

    /**
     * Search the solutions published by companies other than Microsoft in the Partner Center catalog, and return the matches with their identifiers and publisher names.  Use it the same way as AzureMicrosoftSolutionLookup — to turn a solution name into the identifier an Azure co-sell referral needs under `details.requirements.solutions` — when the solution belongs to an ISV. Search here, pick the match, then pass its id to CreateCosellReferral.  Search Microsoft\'s own products with AzureMicrosoftSolutionLookup; this covers everything published by someone else, including your own listings. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing.
     * Search third-party solutions for an Azure co-sell
     * @param param the request object
     */
    public azureThirdPartySolutionLookupWithHttpInfo(param: CosellApiAzureThirdPartySolutionLookupRequest, options?: ConfigurationOptions): Promise<HttpInfo<ThirdPartySolutionLookupResponse>> {
        return this.api.azureThirdPartySolutionLookupWithHttpInfo(param.orgId, param.searchTerm,  options).toPromise();
    }

    /**
     * Search the solutions published by companies other than Microsoft in the Partner Center catalog, and return the matches with their identifiers and publisher names.  Use it the same way as AzureMicrosoftSolutionLookup — to turn a solution name into the identifier an Azure co-sell referral needs under `details.requirements.solutions` — when the solution belongs to an ISV. Search here, pick the match, then pass its id to CreateCosellReferral.  Search Microsoft\'s own products with AzureMicrosoftSolutionLookup; this covers everything published by someone else, including your own listings. Reads the catalog through this organization\'s Microsoft Partner Center connection and changes nothing.
     * Search third-party solutions for an Azure co-sell
     * @param param the request object
     */
    public azureThirdPartySolutionLookup(param: CosellApiAzureThirdPartySolutionLookupRequest, options?: ConfigurationOptions): Promise<ThirdPartySolutionLookupResponse> {
        return this.api.azureThirdPartySolutionLookup(param.orgId, param.searchTerm,  options).toPromise();
    }

    /**
     * Create 2 to 30 co-sell referrals in one call, submitted to the partner one after another; send one batch at a time. Supports AWS / AZURE / GCP / ORACLE (CRM-driven bulk share). Each item in the batch is an `orm.CosellReferral` value following the same partner-specific nested required-field rules as CreateCosellReferral — see that operation\'s description for the exact `info.aceOpportunityV2` / `info.microsoftReferralSet` / `info.gcpOpportunityV2` / `info.oracleCceEngagement` paths. An ORACLE item Oracle would refuse is stored CREATE_FAILED with the reason and the others go on; while the organization requires a person to approve referrals, each ORACLE item is held as DRAFT. An ORACLE batch needs crmPartner SALESFORCE, HUBSPOT or DYNAMICS365, with each key that CRM\'s record ID; otherwise it answers 400. An ORACLE item whose CRM record already has an Oracle referral is skipped, since Oracle cannot remove an engagement; if that referral\'s create failed, that same referral is submitted again. A SUGER bulk deal-registration upload is the AI service operation BatchCreateSugerCosellReferrals; this operation answers 400 naming it.  IMPORTANT: a batch takes at most 30 referrals. Split a larger set into batches and send them one after another, each once the one before it has finished.  Only one bulk share per organization per cloud runs at a time, whichever CRM it comes from. While one is running, another for the same cloud answers 409 and nothing is created; send it again once the running one has finished.  Use this when: user wants to share 2 or more opportunities with a partner. For a single referral, use CreateCosellReferral.  For an AI agent (an org OAuth app calling through the Suger MCP): an ORACLE batch is refused, as a single Oracle create is; a person submits those. Every other item follows the agent rules in CreateCosellReferral\'s description — new referrals only. A batch for AWS, AZURE or GCP is refused outright while the organization requires a person to approve referrals, because the batch path cannot hold them as DRAFT; create those one at a time with CreateCosellReferral, one call after another and never in parallel, so each is held properly. An AWS item whose submitted text, after validation, carries something an agent may not send is recorded as CREATE_FAILED for a person; it is not refused with a 400.
     * Batch create co-sell referrals
     * @param param the request object
     */
    public batchCreateCosellReferralsWithHttpInfo(param: CosellApiBatchCreateCosellReferralsRequest, options?: ConfigurationOptions): Promise<HttpInfo<OperationExecutionDetails>> {
        return this.api.batchCreateCosellReferralsWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create 2 to 30 co-sell referrals in one call, submitted to the partner one after another; send one batch at a time. Supports AWS / AZURE / GCP / ORACLE (CRM-driven bulk share). Each item in the batch is an `orm.CosellReferral` value following the same partner-specific nested required-field rules as CreateCosellReferral — see that operation\'s description for the exact `info.aceOpportunityV2` / `info.microsoftReferralSet` / `info.gcpOpportunityV2` / `info.oracleCceEngagement` paths. An ORACLE item Oracle would refuse is stored CREATE_FAILED with the reason and the others go on; while the organization requires a person to approve referrals, each ORACLE item is held as DRAFT. An ORACLE batch needs crmPartner SALESFORCE, HUBSPOT or DYNAMICS365, with each key that CRM\'s record ID; otherwise it answers 400. An ORACLE item whose CRM record already has an Oracle referral is skipped, since Oracle cannot remove an engagement; if that referral\'s create failed, that same referral is submitted again. A SUGER bulk deal-registration upload is the AI service operation BatchCreateSugerCosellReferrals; this operation answers 400 naming it.  IMPORTANT: a batch takes at most 30 referrals. Split a larger set into batches and send them one after another, each once the one before it has finished.  Only one bulk share per organization per cloud runs at a time, whichever CRM it comes from. While one is running, another for the same cloud answers 409 and nothing is created; send it again once the running one has finished.  Use this when: user wants to share 2 or more opportunities with a partner. For a single referral, use CreateCosellReferral.  For an AI agent (an org OAuth app calling through the Suger MCP): an ORACLE batch is refused, as a single Oracle create is; a person submits those. Every other item follows the agent rules in CreateCosellReferral\'s description — new referrals only. A batch for AWS, AZURE or GCP is refused outright while the organization requires a person to approve referrals, because the batch path cannot hold them as DRAFT; create those one at a time with CreateCosellReferral, one call after another and never in parallel, so each is held properly. An AWS item whose submitted text, after validation, carries something an agent may not send is recorded as CREATE_FAILED for a person; it is not refused with a 400.
     * Batch create co-sell referrals
     * @param param the request object
     */
    public batchCreateCosellReferrals(param: CosellApiBatchCreateCosellReferralsRequest, options?: ConfigurationOptions): Promise<OperationExecutionDetails> {
        return this.api.batchCreateCosellReferrals(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Read one or more CRM records (for example Salesforce Opportunities) and return what each would look like as a co-sell referral for a chosen cloud partner, with the seller\'s CRM field values already mapped onto that partner\'s opportunity fields. Nothing is created or modified — not in Suger and not in the CRM.  Use this when a seller wants to share an opportunity with a cloud partner and it already exists in their CRM: read it here first, show the seller the mapped result, and then pass that content to CreateCosellReferral. Offer this path before asking a seller to type opportunity details by hand.  `crmPartner` is where the records come from (SALESFORCE, HUBSPOT, DYNAMICS365). `crmRecordIds` are that system\'s record IDs — Salesforce Opportunity IDs are 15 or 18 characters and begin with `006`. `partner` is the cloud partner the referral is destined for (AWS, AZURE, GCP, ORACLE); the same CRM record maps differently per partner, so pass the one the seller intends to share with. An ORACLE result is the engagement to create in `info.oracleCceEngagement`; its commercial line has no product until one is chosen from ListOracleSalesCatalogItems.  Keep the batch small (at most 20 records) to stay within CRM API limits.  To find out which required partner fields the mapped result is still missing, pass that result to ValidateReferral.  A SUGER preview (a co-sell shared with a partner company through Suger) is the AI service operation BatchPreviewSugerCosellReferrals; this operation answers 400 naming it.
     * Preview co-sell referrals mapped from CRM records
     * @param param the request object
     */
    public batchPreviewCosellReferralsWithHttpInfo(param: CosellApiBatchPreviewCosellReferralsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<OrmCosellReferral>>> {
        return this.api.batchPreviewCosellReferralsWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Read one or more CRM records (for example Salesforce Opportunities) and return what each would look like as a co-sell referral for a chosen cloud partner, with the seller\'s CRM field values already mapped onto that partner\'s opportunity fields. Nothing is created or modified — not in Suger and not in the CRM.  Use this when a seller wants to share an opportunity with a cloud partner and it already exists in their CRM: read it here first, show the seller the mapped result, and then pass that content to CreateCosellReferral. Offer this path before asking a seller to type opportunity details by hand.  `crmPartner` is where the records come from (SALESFORCE, HUBSPOT, DYNAMICS365). `crmRecordIds` are that system\'s record IDs — Salesforce Opportunity IDs are 15 or 18 characters and begin with `006`. `partner` is the cloud partner the referral is destined for (AWS, AZURE, GCP, ORACLE); the same CRM record maps differently per partner, so pass the one the seller intends to share with. An ORACLE result is the engagement to create in `info.oracleCceEngagement`; its commercial line has no product until one is chosen from ListOracleSalesCatalogItems.  Keep the batch small (at most 20 records) to stay within CRM API limits.  To find out which required partner fields the mapped result is still missing, pass that result to ValidateReferral.  A SUGER preview (a co-sell shared with a partner company through Suger) is the AI service operation BatchPreviewSugerCosellReferrals; this operation answers 400 naming it.
     * Preview co-sell referrals mapped from CRM records
     * @param param the request object
     */
    public batchPreviewCosellReferrals(param: CosellApiBatchPreviewCosellReferralsRequest, options?: ConfigurationOptions): Promise<Array<OrmCosellReferral>> {
        return this.api.batchPreviewCosellReferrals(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Share ONE opportunity with AWS / AZURE / GCP; for several, use BatchCreateCosellReferrals, never parallel calls. Creates a new outbound co-sell referral to share a sales opportunity with a cloud partner, and can also resubmit a previously failed referral.  Request body is `orm.CosellReferral` with `partner` set and the partner-specific opportunity nested under `info` (NOT flat top-level fields). Required nested paths by partner: - AWS (`info.aceOpportunityV2`, field names as GetCosellReferral returns them, e.g. `Customer.Account.CompanyName`): `Customer.Account.CompanyName`, `.Industry` (ACE industry list), `.WebsiteUrl` (unless `NationalSecurity` is Yes), `.Address.CountryCode`, `.Address.PostalCode` in that country\'s format, `.Address.StateOrRegion` for the US; `PrimaryNeedsFromAws` (at least one); `Project.CustomerBusinessProblem` (at least 20 characters); `RelatedEntityIdentifiers.Solutions` (at least one ACE solution id); `LifeCycle.TargetCloseDate` (YYYY-MM-DD, no more than 30 days in the past). Send `Project.Title` too: it names the opportunity in ACE and is what the duplicate check in ValidateReferral matches on. - AZURE (`info.createMicrosoftReferralRequest` -- not the `info.microsoftReferralSet` that GetCosellReferral returns): `name` (Deal Name); at least one `team[]` entry with `email`/`firstName`/`lastName`; `details.closingDateTime` (today or later); `details.dealValue` above 0; `details.requirements.solutions` (at least one, see below); and `details.requirements.additionalRequirements.attributes` holding a `SolutionArea` with its matching `Conversation`, plus `CustomerMarketplaceIntent` (set to HaveNotDecided when omitted). Country, currency and phone default to US / USD when omitted. - AZURE co-sell vs partner-led: `invitations[]` decides it. An entry with `organizationId` `msft` and an `assistanceRequestCode` other than NoHelpRequired (WorkloadSpecificValueProposition, CustomerTechnicalArchitecture, ProofOfConceptOrDemo, QuotesOrLicensing, PostSalesCustomerSuccess, GeneralOrOther) makes it a co-sell: the referral is type Shared with deal type IPCosell (or ServicesCosell when sent, which also needs a `PartnerRole` attribute), and `customerProfile.team` must hold a customer contact whose email domain differs from your team\'s. With no such invitation it is partner-led: type Independent, deal type Private. Microsoft\'s copy of a co-sell is created after yours, on the same engagement. - GCP:   `info.gcpOpportunityV2.customerInfo.customerDetails.organizationName`, `.domain`, `.address.regionCode`, `.industry`, `.employeeCount`, and `info.gcpOpportunityV2.customerInfo.contact.{givenName,familyName,email}`.  Call ValidateReferral first to surface missing fields.  AZURE requires at least one entry under `details.requirements.solutions`, and its `id` is a Microsoft Partner Center catalog identifier — resolve it with AzureMicrosoftSolutionLookup (Microsoft\'s own products) or AzureThirdPartySolutionLookup (published by anyone else) and pass the id you get back. It cannot be guessed from the product name.  `id` is optional and is chosen by you: any string of at most 36 characters, unique in your organization; a UUID is generated when it is omitted. Always send one, so a retry can be matched to the first attempt. For AWS, AZURE and GCP, an `id` that names a referral of another partner (another cloud, an Oracle CCE or a SUGER referral) is refused with 409 and that referral is left unchanged; leave the `id` out, or choose a new one, to create the referral.  Retrying: the partner submission runs after this call returns, so a 500 never means the partner already has the opportunity -- but calling create again with the same `id` overwrites the stored referral and submits it to the partner again; AWS may reject the repeat as a \"Duplicate Record\", leaving the referral CREATE_FAILED. Before retrying, call GetCosellReferral with your `id`: if it is not found, retry with the same body; if it is PENDING_CREATE, wait and poll, since the submission is in progress -- unless the 500 said the create workflow failed to start, in which case retry with the same body; if it is CREATE_FAILED, resubmit as described below; any other status means the create succeeded, so do not call create again.  Submission is automatic: the create workflow fires immediately and submits to the partner — DO NOT call SyncSingleReferral afterwards for the initial submit. Resulting status is PENDING_CREATE on success, or CREATE_FAILED if the partner API rejects. To resubmit a CREATE_FAILED referral, fetch it with GetCosellReferral and re-call this endpoint with that same body (same `id`, with any fields fixed; for AZURE send the corrected `info.createMicrosoftReferralRequest`, and only when `info.microsoftReferralSet.self.id` is still empty -- a non-empty one means Partner Center already holds the referral) — do NOT use UpdateCosellReferral for this: resubmitting runs different validation than an edit, and for AWS the update is rejected outright.  Exception: if the org has the referral approval process enabled AND the referral\'s `approvalInfo.status` is not \"Approved\" (and this is a brand-new referral, not a resubmit), the referral is saved as DRAFT and the workflow does NOT fire. The user must approve via the Suger Console before the workflow runs.  Note that PATCH UpdateCosellReferral accepts business-field edits but the unified `status` is recomputed server-side from partner-specific fields (e.g. AWS uses `info.aceOpportunityV2.lifeCycle`), so passing a top-level `status` is not how you change state.  `partner` selects the cloud provider the opportunity is shared with: AWS, AZURE, GCP or ORACLE. Sharing with another company you partner with through Suger (partner SUGER) is the AI service operation CreateSugerCosellReferral; this operation answers 400 naming it.  Partner ORACLE creates an engagement in Oracle CCE from `info.oracleCceEngagement`: `engagementName`, `estimatedCloseDate` (YYYY-MM-DD), `customer` (`name`, `address.addressLine1`, `address.city`, `address.countryCode`), `commercialLines` (`productId` and attribute codes from ListOracleSalesCatalogItems, `estimatedAmount.value` as a decimal string, `estimatedAmount.currencyCode`) and `contacts` (partner sales reps, exactly one of them primary, and at least one customer contact). A missing or malformed field is answered 400 naming it. The response\'s `referralId` is the referral, PENDING_CREATE until Oracle confirms it (IN_REVIEW, with `externalId`) or refuses it (CREATE_FAILED, with Oracle\'s message in `errorMessages`). Send a CREATE_FAILED referral again with its `id` once fixed. A referral that already has an Oracle engagement, or whose create is still in progress, is answered 409. AI agents cannot create ORACLE referrals.  Use this when: user wants to share a sales opportunity with a cloud provider (AWS, AZURE, GCP, ORACLE).  Several referrals: AWS accepts about one write per second per partner account, and creates sent in parallel compete for it, so some time out and are left in PENDING_CREATE with no AWS opportunity. Send several referrals with BatchCreateCosellReferrals (up to 30 per call), which submits them one after another, and send one batch at a time: wait until a batch\'s referrals have left PENDING_CREATE before sending the next. Through the Suger MCP, an AWS create is answered 429, and nothing is saved, while 5 of the organization\'s AWS creates are still in progress. A create is in progress until it leaves PENDING_CREATE or is 10 minutes old, so creates are accepted again once fewer than 5 are, and the ones counted stop counting within 10 minutes. ListCosellReferrals with `q=(and (= partner \"AWS\") (= status \"PENDING_CREATE\"))` lists the AWS referrals in PENDING_CREATE.  For an AI agent (an org OAuth app calling through the Suger MCP) this operation creates only, and the paragraphs above on retrying and on resubmitting a CREATE_FAILED referral do not apply to you. Sending the `id` of a referral that already exists is refused, and so is sending a partner\'s own opportunity id (`info.aceOpportunityV2.id`, `info.gcpOpportunityV2.name`) that the organization already holds — both of those change an existing referral, and the refusal names how: with UpdateCosellReferral where you may change that referral, otherwise by a person in the Suger Console (who also resubmits a CREATE_FAILED referral). `approvalInfo`, `externalId`, `status`, `forceCreate` and the partner\'s opportunity id are ignored on your creates, so a create always creates, and so are `metaInfo.awsInvitePartnerRequests` and every `info.createMicrosoftReferralRequest.invitations` entry other than Microsoft\'s (`msft`): inviting a partner company onto the opportunity is left to a person. For AWS, text an agent may not send is refused both as you send it and as it is submitted, after Suger\'s validation, which may shorten fields or write a missing or too-short `project.customerBusinessProblem`: send that field complete. It is held as DRAFT whenever the organization requires a person to approve referrals.
     * Create one co-sell referral (outbound)
     * @param param the request object
     */
    public createCosellReferralWithHttpInfo(param: CosellApiCreateCosellReferralRequest, options?: ConfigurationOptions): Promise<HttpInfo<OperationExecutionDetails>> {
        return this.api.createCosellReferralWithHttpInfo(param.orgId, param.data, param.forceCreate,  options).toPromise();
    }

    /**
     * Share ONE opportunity with AWS / AZURE / GCP; for several, use BatchCreateCosellReferrals, never parallel calls. Creates a new outbound co-sell referral to share a sales opportunity with a cloud partner, and can also resubmit a previously failed referral.  Request body is `orm.CosellReferral` with `partner` set and the partner-specific opportunity nested under `info` (NOT flat top-level fields). Required nested paths by partner: - AWS (`info.aceOpportunityV2`, field names as GetCosellReferral returns them, e.g. `Customer.Account.CompanyName`): `Customer.Account.CompanyName`, `.Industry` (ACE industry list), `.WebsiteUrl` (unless `NationalSecurity` is Yes), `.Address.CountryCode`, `.Address.PostalCode` in that country\'s format, `.Address.StateOrRegion` for the US; `PrimaryNeedsFromAws` (at least one); `Project.CustomerBusinessProblem` (at least 20 characters); `RelatedEntityIdentifiers.Solutions` (at least one ACE solution id); `LifeCycle.TargetCloseDate` (YYYY-MM-DD, no more than 30 days in the past). Send `Project.Title` too: it names the opportunity in ACE and is what the duplicate check in ValidateReferral matches on. - AZURE (`info.createMicrosoftReferralRequest` -- not the `info.microsoftReferralSet` that GetCosellReferral returns): `name` (Deal Name); at least one `team[]` entry with `email`/`firstName`/`lastName`; `details.closingDateTime` (today or later); `details.dealValue` above 0; `details.requirements.solutions` (at least one, see below); and `details.requirements.additionalRequirements.attributes` holding a `SolutionArea` with its matching `Conversation`, plus `CustomerMarketplaceIntent` (set to HaveNotDecided when omitted). Country, currency and phone default to US / USD when omitted. - AZURE co-sell vs partner-led: `invitations[]` decides it. An entry with `organizationId` `msft` and an `assistanceRequestCode` other than NoHelpRequired (WorkloadSpecificValueProposition, CustomerTechnicalArchitecture, ProofOfConceptOrDemo, QuotesOrLicensing, PostSalesCustomerSuccess, GeneralOrOther) makes it a co-sell: the referral is type Shared with deal type IPCosell (or ServicesCosell when sent, which also needs a `PartnerRole` attribute), and `customerProfile.team` must hold a customer contact whose email domain differs from your team\'s. With no such invitation it is partner-led: type Independent, deal type Private. Microsoft\'s copy of a co-sell is created after yours, on the same engagement. - GCP:   `info.gcpOpportunityV2.customerInfo.customerDetails.organizationName`, `.domain`, `.address.regionCode`, `.industry`, `.employeeCount`, and `info.gcpOpportunityV2.customerInfo.contact.{givenName,familyName,email}`.  Call ValidateReferral first to surface missing fields.  AZURE requires at least one entry under `details.requirements.solutions`, and its `id` is a Microsoft Partner Center catalog identifier — resolve it with AzureMicrosoftSolutionLookup (Microsoft\'s own products) or AzureThirdPartySolutionLookup (published by anyone else) and pass the id you get back. It cannot be guessed from the product name.  `id` is optional and is chosen by you: any string of at most 36 characters, unique in your organization; a UUID is generated when it is omitted. Always send one, so a retry can be matched to the first attempt. For AWS, AZURE and GCP, an `id` that names a referral of another partner (another cloud, an Oracle CCE or a SUGER referral) is refused with 409 and that referral is left unchanged; leave the `id` out, or choose a new one, to create the referral.  Retrying: the partner submission runs after this call returns, so a 500 never means the partner already has the opportunity -- but calling create again with the same `id` overwrites the stored referral and submits it to the partner again; AWS may reject the repeat as a \"Duplicate Record\", leaving the referral CREATE_FAILED. Before retrying, call GetCosellReferral with your `id`: if it is not found, retry with the same body; if it is PENDING_CREATE, wait and poll, since the submission is in progress -- unless the 500 said the create workflow failed to start, in which case retry with the same body; if it is CREATE_FAILED, resubmit as described below; any other status means the create succeeded, so do not call create again.  Submission is automatic: the create workflow fires immediately and submits to the partner — DO NOT call SyncSingleReferral afterwards for the initial submit. Resulting status is PENDING_CREATE on success, or CREATE_FAILED if the partner API rejects. To resubmit a CREATE_FAILED referral, fetch it with GetCosellReferral and re-call this endpoint with that same body (same `id`, with any fields fixed; for AZURE send the corrected `info.createMicrosoftReferralRequest`, and only when `info.microsoftReferralSet.self.id` is still empty -- a non-empty one means Partner Center already holds the referral) — do NOT use UpdateCosellReferral for this: resubmitting runs different validation than an edit, and for AWS the update is rejected outright.  Exception: if the org has the referral approval process enabled AND the referral\'s `approvalInfo.status` is not \"Approved\" (and this is a brand-new referral, not a resubmit), the referral is saved as DRAFT and the workflow does NOT fire. The user must approve via the Suger Console before the workflow runs.  Note that PATCH UpdateCosellReferral accepts business-field edits but the unified `status` is recomputed server-side from partner-specific fields (e.g. AWS uses `info.aceOpportunityV2.lifeCycle`), so passing a top-level `status` is not how you change state.  `partner` selects the cloud provider the opportunity is shared with: AWS, AZURE, GCP or ORACLE. Sharing with another company you partner with through Suger (partner SUGER) is the AI service operation CreateSugerCosellReferral; this operation answers 400 naming it.  Partner ORACLE creates an engagement in Oracle CCE from `info.oracleCceEngagement`: `engagementName`, `estimatedCloseDate` (YYYY-MM-DD), `customer` (`name`, `address.addressLine1`, `address.city`, `address.countryCode`), `commercialLines` (`productId` and attribute codes from ListOracleSalesCatalogItems, `estimatedAmount.value` as a decimal string, `estimatedAmount.currencyCode`) and `contacts` (partner sales reps, exactly one of them primary, and at least one customer contact). A missing or malformed field is answered 400 naming it. The response\'s `referralId` is the referral, PENDING_CREATE until Oracle confirms it (IN_REVIEW, with `externalId`) or refuses it (CREATE_FAILED, with Oracle\'s message in `errorMessages`). Send a CREATE_FAILED referral again with its `id` once fixed. A referral that already has an Oracle engagement, or whose create is still in progress, is answered 409. AI agents cannot create ORACLE referrals.  Use this when: user wants to share a sales opportunity with a cloud provider (AWS, AZURE, GCP, ORACLE).  Several referrals: AWS accepts about one write per second per partner account, and creates sent in parallel compete for it, so some time out and are left in PENDING_CREATE with no AWS opportunity. Send several referrals with BatchCreateCosellReferrals (up to 30 per call), which submits them one after another, and send one batch at a time: wait until a batch\'s referrals have left PENDING_CREATE before sending the next. Through the Suger MCP, an AWS create is answered 429, and nothing is saved, while 5 of the organization\'s AWS creates are still in progress. A create is in progress until it leaves PENDING_CREATE or is 10 minutes old, so creates are accepted again once fewer than 5 are, and the ones counted stop counting within 10 minutes. ListCosellReferrals with `q=(and (= partner \"AWS\") (= status \"PENDING_CREATE\"))` lists the AWS referrals in PENDING_CREATE.  For an AI agent (an org OAuth app calling through the Suger MCP) this operation creates only, and the paragraphs above on retrying and on resubmitting a CREATE_FAILED referral do not apply to you. Sending the `id` of a referral that already exists is refused, and so is sending a partner\'s own opportunity id (`info.aceOpportunityV2.id`, `info.gcpOpportunityV2.name`) that the organization already holds — both of those change an existing referral, and the refusal names how: with UpdateCosellReferral where you may change that referral, otherwise by a person in the Suger Console (who also resubmits a CREATE_FAILED referral). `approvalInfo`, `externalId`, `status`, `forceCreate` and the partner\'s opportunity id are ignored on your creates, so a create always creates, and so are `metaInfo.awsInvitePartnerRequests` and every `info.createMicrosoftReferralRequest.invitations` entry other than Microsoft\'s (`msft`): inviting a partner company onto the opportunity is left to a person. For AWS, text an agent may not send is refused both as you send it and as it is submitted, after Suger\'s validation, which may shorten fields or write a missing or too-short `project.customerBusinessProblem`: send that field complete. It is held as DRAFT whenever the organization requires a person to approve referrals.
     * Create one co-sell referral (outbound)
     * @param param the request object
     */
    public createCosellReferral(param: CosellApiCreateCosellReferralRequest, options?: ConfigurationOptions): Promise<OperationExecutionDetails> {
        return this.api.createCosellReferral(param.orgId, param.data, param.forceCreate,  options).toPromise();
    }

    /**
     * Retrieve co-sell analytics for the organization. The response shape depends on the `page` query param: - (page omitted): legacy 12-month overview (Overview + CntMonthly only; a different schema from the page-specific responses below) - performance: aggregate KPIs over the period (pipeline, win rate, etc.) — pass `page=performance` explicitly - actions: outstanding referrals needing user action - logs: time-ordered execution log (returns ListOperationsResponse, not CosellDashboardData)  Time window controlled by `period` (7d, 30d default, quarter, year, or `custom_<YYYY-MM-DD>_<YYYY-MM-DD>` for an explicit range). On the logs page, further narrow with `partner` (AWS / AZURE / GCP), `action`, `status` (Temporal workflow status: Running/Completed/Failed/Canceled/Terminated/ContinuedAsNew/TimedOut — NOT the Suger referral status enum), and `search` (free text or UUID).  Use this when: user asks for co-sell KPIs, pipeline summary, or recent activity.
     * Get co-sell dashboard / insights
     * @param param the request object
     */
    public getCosellDashboardWithHttpInfo(param: CosellApiGetCosellDashboardRequest, options?: ConfigurationOptions): Promise<HttpInfo<CosellDashboardData>> {
        return this.api.getCosellDashboardWithHttpInfo(param.orgId, param.contactId, param.page, param.period, param.nocache, param.action, param.partner, param.status, param.search, param.offsetToken, param.pageSize,  options).toPromise();
    }

    /**
     * Retrieve co-sell analytics for the organization. The response shape depends on the `page` query param: - (page omitted): legacy 12-month overview (Overview + CntMonthly only; a different schema from the page-specific responses below) - performance: aggregate KPIs over the period (pipeline, win rate, etc.) — pass `page=performance` explicitly - actions: outstanding referrals needing user action - logs: time-ordered execution log (returns ListOperationsResponse, not CosellDashboardData)  Time window controlled by `period` (7d, 30d default, quarter, year, or `custom_<YYYY-MM-DD>_<YYYY-MM-DD>` for an explicit range). On the logs page, further narrow with `partner` (AWS / AZURE / GCP), `action`, `status` (Temporal workflow status: Running/Completed/Failed/Canceled/Terminated/ContinuedAsNew/TimedOut — NOT the Suger referral status enum), and `search` (free text or UUID).  Use this when: user asks for co-sell KPIs, pipeline summary, or recent activity.
     * Get co-sell dashboard / insights
     * @param param the request object
     */
    public getCosellDashboard(param: CosellApiGetCosellDashboardRequest, options?: ConfigurationOptions): Promise<CosellDashboardData> {
        return this.api.getCosellDashboard(param.orgId, param.contactId, param.page, param.period, param.nocache, param.action, param.partner, param.status, param.search, param.offsetToken, param.pageSize,  options).toPromise();
    }

    /**
     * Fetch full details of a single co-sell referral, including partner-specific fields, current Suger unified status, stage, sync history, and linked CRM record.  Cloud co-sell referrals (AWS / AZURE / GCP) only: a SUGER referral answers 400 naming the AI service operation GetSugerCosellReferral, which serves it.  An AWS referral also carries its AWS ACE scores: the engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend`. They are absent until AWS has scored the opportunity.  Use this when: user wants to inspect one specific referral (after listing or by ID).
     * Get a co-sell referral by ID
     * @param param the request object
     */
    public getCosellReferralWithHttpInfo(param: CosellApiGetCosellReferralRequest, options?: ConfigurationOptions): Promise<HttpInfo<OrmCosellReferral>> {
        return this.api.getCosellReferralWithHttpInfo(param.orgId, param.referralId,  options).toPromise();
    }

    /**
     * Fetch full details of a single co-sell referral, including partner-specific fields, current Suger unified status, stage, sync history, and linked CRM record.  Cloud co-sell referrals (AWS / AZURE / GCP) only: a SUGER referral answers 400 naming the AI service operation GetSugerCosellReferral, which serves it.  An AWS referral also carries its AWS ACE scores: the engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend`. They are absent until AWS has scored the opportunity.  Use this when: user wants to inspect one specific referral (after listing or by ID).
     * Get a co-sell referral by ID
     * @param param the request object
     */
    public getCosellReferral(param: CosellApiGetCosellReferralRequest, options?: ConfigurationOptions): Promise<OrmCosellReferral> {
        return this.api.getCosellReferral(param.orgId, param.referralId,  options).toPromise();
    }

    /**
     * Fetch full details of a single co-sell lead, including the invitation and (once accepted) the full lead context: customer, interactions, AI readiness insights, qualification status, and any conversion links to the resulting opportunity/referral. The customer block carries the company name and the contact AWS supplied with the invitation — name, title, email and phone where present — alongside the project description and expected spend.
     * Get a co-sell lead by ID
     * @param param the request object
     */
    public getLeadWithHttpInfo(param: CosellApiGetLeadRequest, options?: ConfigurationOptions): Promise<HttpInfo<OrmCosellLead>> {
        return this.api.getLeadWithHttpInfo(param.orgId, param.leadId,  options).toPromise();
    }

    /**
     * Fetch full details of a single co-sell lead, including the invitation and (once accepted) the full lead context: customer, interactions, AI readiness insights, qualification status, and any conversion links to the resulting opportunity/referral. The customer block carries the company name and the contact AWS supplied with the invitation — name, title, email and phone where present — alongside the project description and expected spend.
     * Get a co-sell lead by ID
     * @param param the request object
     */
    public getLead(param: CosellApiGetLeadRequest, options?: ConfigurationOptions): Promise<OrmCosellLead> {
        return this.api.getLead(param.orgId, param.leadId,  options).toPromise();
    }

    /**
     * Look up partner-side contacts (AWS / AZURE / GCP partner reps) associated with a buyer company, identified by its primary email domain (e.g. \"example.com\"). Each contact comes back with a per-partner count of historical referrals, so the caller can identify counterparts by referral volume.  Use this when: user is drafting a co-sell referral and needs to pick which partner contact to assign, or wants to see \"who at AWS / Azure / GCP have we worked with for this company before\".  Here \"partner\" means the cloud provider, and the domain you pass is the CUSTOMER\'s. For the people at a company in your own partner program, use GetPrmPartnerContacts, which takes a partnership id. Standing Partner Development Managers are left out of these results, since they are not tied to a particular deal.
     * List known partner contacts for a buyer company
     * @param param the request object
     */
    public getPartnerContactsWithHttpInfo(param: CosellApiGetPartnerContactsRequest, options?: ConfigurationOptions): Promise<HttpInfo<PartnerContactsResponse>> {
        return this.api.getPartnerContactsWithHttpInfo(param.orgId, param.companyDomain,  options).toPromise();
    }

    /**
     * Look up partner-side contacts (AWS / AZURE / GCP partner reps) associated with a buyer company, identified by its primary email domain (e.g. \"example.com\"). Each contact comes back with a per-partner count of historical referrals, so the caller can identify counterparts by referral volume.  Use this when: user is drafting a co-sell referral and needs to pick which partner contact to assign, or wants to see \"who at AWS / Azure / GCP have we worked with for this company before\".  Here \"partner\" means the cloud provider, and the domain you pass is the CUSTOMER\'s. For the people at a company in your own partner program, use GetPrmPartnerContacts, which takes a partnership id. Standing Partner Development Managers are left out of these results, since they are not tied to a particular deal.
     * List known partner contacts for a buyer company
     * @param param the request object
     */
    public getPartnerContacts(param: CosellApiGetPartnerContactsRequest, options?: ConfigurationOptions): Promise<PartnerContactsResponse> {
        return this.api.getPartnerContacts(param.orgId, param.companyDomain,  options).toPromise();
    }

    /**
     * Ask AWS Partner Central which funding programs this co-sell referral qualifies for. Returns the funding overview — the agent\'s own assessment, which states plainly when no funding matches and what to do next — together with the other funding cards this deal qualifies for, each with the triggerId to request it. Those are listed, not run: every card is a separate call to the AWS agent, so ask for one by passing triggerId. Amounts in the text are estimates and eligibility assessments, not approvals; requesting the money is a separate funding application. A triggerId must be the funding overview or one of availableCards. When AWS has not answered within about 25 seconds the result has pending true and no content: the answer is still being generated, so call again in about a minute — that call returns the answer, or the error if AWS failed. Requires the organization to have connected the AWS Partner Central agent integration, and the referral to be an AWS referral already synced to ACE.
     * Get a referral\'s AWS funding recommendation
     * @param param the request object
     */
    public getReferralFundingRecommendationWithHttpInfo(param: CosellApiGetReferralFundingRecommendationRequest, options?: ConfigurationOptions): Promise<HttpInfo<ReferralFundingRecommendation>> {
        return this.api.getReferralFundingRecommendationWithHttpInfo(param.orgId, param.referralId, param.triggerId,  options).toPromise();
    }

    /**
     * Ask AWS Partner Central which funding programs this co-sell referral qualifies for. Returns the funding overview — the agent\'s own assessment, which states plainly when no funding matches and what to do next — together with the other funding cards this deal qualifies for, each with the triggerId to request it. Those are listed, not run: every card is a separate call to the AWS agent, so ask for one by passing triggerId. Amounts in the text are estimates and eligibility assessments, not approvals; requesting the money is a separate funding application. A triggerId must be the funding overview or one of availableCards. When AWS has not answered within about 25 seconds the result has pending true and no content: the answer is still being generated, so call again in about a minute — that call returns the answer, or the error if AWS failed. Requires the organization to have connected the AWS Partner Central agent integration, and the referral to be an AWS referral already synced to ACE.
     * Get a referral\'s AWS funding recommendation
     * @param param the request object
     */
    public getReferralFundingRecommendation(param: CosellApiGetReferralFundingRecommendationRequest, options?: ConfigurationOptions): Promise<ReferralFundingRecommendation> {
        return this.api.getReferralFundingRecommendation(param.orgId, param.referralId, param.triggerId,  options).toPromise();
    }

    /**
     * List co-sell referrals under the organization with pagination, filters, and sort.  Covers both inbound (received from a partner) and outbound (shared by us). Use the `q` filter expression to scope by `partner` (AWS / AZURE / GCP), `status`, `stage`, time range, etc.  Lists cloud co-sell referrals (AWS / AZURE / GCP) only. Referrals shared with a partner company through Suger (partner SUGER) are not returned here: the AI service operation ListAllCosellReferrals lists every partner\'s referrals, SUGER included.  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED. (DELETED rows are filtered out server-side.)  Filter example (qs=lisp, the default): `q=(and (= partner \"AWS\") (= status \"IN_REVIEW\"))`.  The equality operator is `=`, not `eq`; an unsupported operator is rejected with 400 \"invalid operator\". Others: `!=`, `>`, `>=`, `<`, `<=`, `in`, `not_in`, `like`, `ilike`, `is_null`, `is_not_null`, `between`, `contains`, `starts_with`, `ends_with`, combined with `and` / `or` / `not`. An unrecognised field name is rejected with \"field <name> not found\". `in` and `not_in` take the values as separate arguments with no brackets: `(in status \"ACTIVE\" \"IN_REVIEW\" \"ACTION_REQUIRED\")`. A bracketed list such as `(in status [\"ACTIVE\" \"IN_REVIEW\"])` is read as `[ACTIVE`, `IN_REVIEW` and `]`, so the first value silently never matches.  JSON paths: `info.<path>` and `metaInfo.<path>` filter inside those documents; a path the schema does not have is rejected with 400. The Co-sell Agent\'s state is `metaInfo.partnerOps`: `(= metaInfo.partnerOps.statusCode \"UPDATE_PROPOSED\")`, `(in metaInfo.partnerOps.statusCode \"NEEDS_NEXT_STEP\" \"NEEDS_CONTACT\")`, a proposal waiting for a person `(is_not_null metaInfo.partnerOps.proposal)`, rejected since a date `(> metaInfo.partnerOps.lastRejection.at \"2026-09-22T00:00:00Z\")` (RFC 3339, UTC), never worked by the agent `(is_null metaInfo.partnerOps)`. Status codes: UPDATE_PROPOSED, UPDATED, REJECTED, NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS, NEEDS_OTHER, DUPLICATE_FOUND, BLOCKED_SENSITIVE, BLOCKED_PAYLOAD, UPDATE_FAILED, CREATE_FAILED.  Use `fields` to return only the columns and JSON paths you need, e.g. `fields=id,name,status,info.aceOpportunityV2.Insights.OpportunityQuality.Score,metaInfo.partnerOps`.  AWS ACE scores: AWS referrals synced from AWS Partner Central carry the AWS engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend` (Improving, Declining, No Change). Filter on them with `engagement_score` (repeat it for several values, e.g. `engagement_score=High&engagement_score=Medium`) and `quality_score_min` (inclusive). Both combine with `q` using AND. A referral AWS has not scored never matches a score filter. Azure and GCP referrals have no such scores.  Use this when: user wants to browse, search, or filter existing co-sell referrals, including by AWS engagement score or quality score.
     * List co-sell referrals (inbound + outbound)
     * @param param the request object
     */
    public listCosellReferralsWithHttpInfo(param: CosellApiListCosellReferralsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListCosellReferralsResponse>> {
        return this.api.listCosellReferralsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.qs, param.q, param.ss, param.s, param.fields, param.engagementScore, param.qualityScoreMin,  options).toPromise();
    }

    /**
     * List co-sell referrals under the organization with pagination, filters, and sort.  Covers both inbound (received from a partner) and outbound (shared by us). Use the `q` filter expression to scope by `partner` (AWS / AZURE / GCP), `status`, `stage`, time range, etc.  Lists cloud co-sell referrals (AWS / AZURE / GCP) only. Referrals shared with a partner company through Suger (partner SUGER) are not returned here: the AI service operation ListAllCosellReferrals lists every partner\'s referrals, SUGER included.  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED. (DELETED rows are filtered out server-side.)  Filter example (qs=lisp, the default): `q=(and (= partner \"AWS\") (= status \"IN_REVIEW\"))`.  The equality operator is `=`, not `eq`; an unsupported operator is rejected with 400 \"invalid operator\". Others: `!=`, `>`, `>=`, `<`, `<=`, `in`, `not_in`, `like`, `ilike`, `is_null`, `is_not_null`, `between`, `contains`, `starts_with`, `ends_with`, combined with `and` / `or` / `not`. An unrecognised field name is rejected with \"field <name> not found\". `in` and `not_in` take the values as separate arguments with no brackets: `(in status \"ACTIVE\" \"IN_REVIEW\" \"ACTION_REQUIRED\")`. A bracketed list such as `(in status [\"ACTIVE\" \"IN_REVIEW\"])` is read as `[ACTIVE`, `IN_REVIEW` and `]`, so the first value silently never matches.  JSON paths: `info.<path>` and `metaInfo.<path>` filter inside those documents; a path the schema does not have is rejected with 400. The Co-sell Agent\'s state is `metaInfo.partnerOps`: `(= metaInfo.partnerOps.statusCode \"UPDATE_PROPOSED\")`, `(in metaInfo.partnerOps.statusCode \"NEEDS_NEXT_STEP\" \"NEEDS_CONTACT\")`, a proposal waiting for a person `(is_not_null metaInfo.partnerOps.proposal)`, rejected since a date `(> metaInfo.partnerOps.lastRejection.at \"2026-09-22T00:00:00Z\")` (RFC 3339, UTC), never worked by the agent `(is_null metaInfo.partnerOps)`. Status codes: UPDATE_PROPOSED, UPDATED, REJECTED, NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS, NEEDS_OTHER, DUPLICATE_FOUND, BLOCKED_SENSITIVE, BLOCKED_PAYLOAD, UPDATE_FAILED, CREATE_FAILED.  Use `fields` to return only the columns and JSON paths you need, e.g. `fields=id,name,status,info.aceOpportunityV2.Insights.OpportunityQuality.Score,metaInfo.partnerOps`.  AWS ACE scores: AWS referrals synced from AWS Partner Central carry the AWS engagement score at `info.aceOpportunityV2.Insights.EngagementScore` (High, Medium, Low), the opportunity quality score at `info.aceOpportunityV2.Insights.OpportunityQuality.Score` (0-100) and its trend at `info.aceOpportunityV2.Insights.OpportunityQuality.Trend` (Improving, Declining, No Change). Filter on them with `engagement_score` (repeat it for several values, e.g. `engagement_score=High&engagement_score=Medium`) and `quality_score_min` (inclusive). Both combine with `q` using AND. A referral AWS has not scored never matches a score filter. Azure and GCP referrals have no such scores.  Use this when: user wants to browse, search, or filter existing co-sell referrals, including by AWS engagement score or quality score.
     * List co-sell referrals (inbound + outbound)
     * @param param the request object
     */
    public listCosellReferrals(param: CosellApiListCosellReferralsRequest, options?: ConfigurationOptions): Promise<ListCosellReferralsResponse> {
        return this.api.listCosellReferrals(param.orgId, param.pageSize, param.pageNumber, param.qs, param.q, param.ss, param.s, param.fields, param.engagementScore, param.qualityScoreMin,  options).toPromise();
    }

    /**
     * List AWS Partner Central co-sell leads for the organization. A lead is an early, inbound-only stage that precedes a co-sell opportunity (referral): AWS sends a lead as an engagement invitation that the partner accepts, qualifies, and can convert into an opportunity. Each lead carries the company name, invitation status, qualification status, the derived unified status, the expiration date, and the time it was received. invitationStatus=PENDING returns the invitations nobody has accepted yet. The two Console views (Lead Invitations vs Leads) are filters over this one list: filter by invitationStatus (PENDING / ACCEPTED / REJECTED / EXPIRED), by qualificationStatus (the free-text funnel value, e.g. Open / Research / Qualified / Disqualified), or by the derived unified status.
     * List co-sell leads
     * @param param the request object
     */
    public listLeadsWithHttpInfo(param: CosellApiListLeadsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<OrmCosellLead>>> {
        return this.api.listLeadsWithHttpInfo(param.orgId, param.invitationStatus, param.qualificationStatus, param.status, param.salesforceOpportunityId, param.salesforceAccountId, param.hubspotCompanyId, param.hubspotDealId, param.offset, param.limit,  options).toPromise();
    }

    /**
     * List AWS Partner Central co-sell leads for the organization. A lead is an early, inbound-only stage that precedes a co-sell opportunity (referral): AWS sends a lead as an engagement invitation that the partner accepts, qualifies, and can convert into an opportunity. Each lead carries the company name, invitation status, qualification status, the derived unified status, the expiration date, and the time it was received. invitationStatus=PENDING returns the invitations nobody has accepted yet. The two Console views (Lead Invitations vs Leads) are filters over this one list: filter by invitationStatus (PENDING / ACCEPTED / REJECTED / EXPIRED), by qualificationStatus (the free-text funnel value, e.g. Open / Research / Qualified / Disqualified), or by the derived unified status.
     * List co-sell leads
     * @param param the request object
     */
    public listLeads(param: CosellApiListLeadsRequest, options?: ConfigurationOptions): Promise<Array<OrmCosellLead>> {
        return this.api.listLeads(param.orgId, param.invitationStatus, param.qualificationStatus, param.status, param.salesforceOpportunityId, param.salesforceAccountId, param.hubspotCompanyId, param.hubspotDealId, param.offset, param.limit,  options).toPromise();
    }

    /**
     * Predict the AWS opportunity quality score (0-100) for a not-yet-submitted AWS co-sell opportunity draft. Runs a deterministic gate (placeholder/empty/product-pitch business problem) that caps the score at 0, then an LLM rubric that returns the predicted score, band, per-dimension breakdown, and prioritized fixes. Use it to show sellers how to improve a referral before submitting. It creates and modifies no referral and writes nothing to the CRM. It does invoke a language model and record AI usage for the organization, so run it when the seller asks how to improve a draft; it is not needed after every edit.  Scope: AWS only. There is no equivalent score for AZURE or GCP opportunities.  How this differs from ValidateReferral: ValidateReferral checks whether the required fields are present and well-formed, and reports same-titled open opportunities. This operation judges how good the narrative content is and returns per-dimension guidance on improving it. Run both before creating an AWS referral.
     * predict AWS opportunity quality score
     * @param param the request object
     */
    public predictReferralQualityScoreWithHttpInfo(param: CosellApiPredictReferralQualityScoreRequest, options?: ConfigurationOptions): Promise<HttpInfo<StructsPredictQualityScoreResponse>> {
        return this.api.predictReferralQualityScoreWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Predict the AWS opportunity quality score (0-100) for a not-yet-submitted AWS co-sell opportunity draft. Runs a deterministic gate (placeholder/empty/product-pitch business problem) that caps the score at 0, then an LLM rubric that returns the predicted score, band, per-dimension breakdown, and prioritized fixes. Use it to show sellers how to improve a referral before submitting. It creates and modifies no referral and writes nothing to the CRM. It does invoke a language model and record AI usage for the organization, so run it when the seller asks how to improve a draft; it is not needed after every edit.  Scope: AWS only. There is no equivalent score for AZURE or GCP opportunities.  How this differs from ValidateReferral: ValidateReferral checks whether the required fields are present and well-formed, and reports same-titled open opportunities. This operation judges how good the narrative content is and returns per-dimension guidance on improving it. Run both before creating an AWS referral.
     * predict AWS opportunity quality score
     * @param param the request object
     */
    public predictReferralQualityScore(param: CosellApiPredictReferralQualityScoreRequest, options?: ConfigurationOptions): Promise<StructsPredictQualityScoreResponse> {
        return this.api.predictReferralQualityScore(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Stage a proposed change to an AWS co-sell referral, or record an outcome that needs a person, without changing the referral. The proposal is stored on the referral\'s metaInfo.partnerOps and shown to the seller on the referral page, where a person approves or rejects it. Use this in Review mode, or when an AWS rep is working the deal: send statusCode UPDATE_PROPOSED with the changed ACE opportunity fields in changes, shaped like the info.aceOpportunityV2 part of a merge=true UpdateCosellReferral body. When a fact needed for the change is missing, send NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS or NEEDS_OTHER with a reason and no changes; DUPLICATE_FOUND, BLOCKED_SENSITIVE and BLOCKED_PAYLOAD record those outcomes the same way. A new proposal replaces one already waiting.  A proposed change must meet the rules an AI agent update meets: the referral is ACTIVE, IN_REVIEW, ACTION_REQUIRED or UPDATE_FAILED and stays open, no field that has a value is blanked, and the new text carries no other cloud\'s name, email address, phone number, pricing or discount term. A refused proposal returns 400 and stores nothing.  A proposed change sent by one of the Co-sell Agent\'s own runs (one carrying runId) is one of its tries on the referral, and is also refused with 400 (a skip, not a failure) while an update applied to the referral waits on AWS\'s re-score -- until AWS changes the score or co-sell motion, or 48 hours after it was applied -- and after 3 tries with the same skill, until a person resets them. A proposal with no runId -- one a person asks for through chat or another MCP client -- is recorded but spends none of the agent\'s tries and is held to neither rule. A proposed change keeps only the fields whose value differs from the referral\'s (text compared ignoring case and spacing, lists in any order); when none is left nothing is stored and the call returns 200 with the unchanged state and a note starting \"no change\". A proposal whose predictedScore is lower than AWS\'s current score is not stored: the call returns 200 with the unchanged state and a note saying why. Every proposal and outcome is also recorded in the referral\'s metaInfo.partnerOpsRuns, which keeps the last 10.  To propose filing an AWS MPOPP funding application for the referral\'s deal, send kind fund-request with statusCode UPDATE_PROPOSED and the application in fundRequest.awsBenefitApplication, naming this referral\'s ACE opportunity in its AssociatedResources as an ARN (info.aceOpportunityV2.Arn; a bare id is refused), with the wallet\'s allocation ARN from ListFundingBenefits, and the alliance contact in PartnerContacts. Suger fills the deal\'s facts itself from the private offer the opportunity links, the opportunity and the wallet, replacing what the caller sent: the buyer AWS account, OfferId, ProductId, TotalContractValue, the credit (2% of the total contract value for new business, 1% for a renewal, as one code), Programs, FulfillmentTypes, Template, Program, ProjectType, CustomerConsidering, the customer\'s country and state, Name, ActivityName, BusinessDescription and fundRequest.summary; it is refused with 400 when the offer is not in Suger or names no buyer account. On a deal over $1M the credit is prefilled at 1%, creditConfirmationRequired is set, and the request never files itself: the approver confirms the amount. It waits in metaInfo.partnerOps.fundRequest, beside any referral change waiting in proposal, and replaces only an earlier fund request. Approving it files the application as the approver. It is refused with 400 when the opportunity already has a funding application in any status (drafts included), when the program is not MPOPP:Activate or MPOPP:Grow, or when the payload fails validation. It is also refused with 400 on fundRequest.awsBenefitApplication.BenefitApplicationDetails.OfferId, storing and filing nothing, unless the offer\'s AWS agreement, as Suger synced it, is active today: one that ended, was cancelled or is in another status says so and names the buyer\'s active renewal offer for the same product, or says there is no AWS renewal; one that has not started names its start date; for one of the Co-sell Agent\'s own runs, either refusal also sets metaInfo.partnerOps.retryAfterBySkill.mpopp-funding (to the start date, or a week on for an agreement that is over) and records a SKIPPED_NO_CHANGE run, spending no try. An offer Suger holds no agreement for is refused as well; the closed-deal, blank-field, never-share, 24-hour CRM-edit and re-score rules above apply only to referral changes, while the 3-tries-per-skill limit applies to both.
     * propose an AWS referral update for a person to approve
     * @param param the request object
     */
    public proposeCosellReferralUpdateWithHttpInfo(param: CosellApiProposeCosellReferralUpdateRequest, options?: ConfigurationOptions): Promise<HttpInfo<CosellAgentReferralState>> {
        return this.api.proposeCosellReferralUpdateWithHttpInfo(param.orgId, param.referralId, param.data,  options).toPromise();
    }

    /**
     * Stage a proposed change to an AWS co-sell referral, or record an outcome that needs a person, without changing the referral. The proposal is stored on the referral\'s metaInfo.partnerOps and shown to the seller on the referral page, where a person approves or rejects it. Use this in Review mode, or when an AWS rep is working the deal: send statusCode UPDATE_PROPOSED with the changed ACE opportunity fields in changes, shaped like the info.aceOpportunityV2 part of a merge=true UpdateCosellReferral body. When a fact needed for the change is missing, send NEEDS_NEXT_STEP, NEEDS_CONTACT, NEEDS_ADDRESS or NEEDS_OTHER with a reason and no changes; DUPLICATE_FOUND, BLOCKED_SENSITIVE and BLOCKED_PAYLOAD record those outcomes the same way. A new proposal replaces one already waiting.  A proposed change must meet the rules an AI agent update meets: the referral is ACTIVE, IN_REVIEW, ACTION_REQUIRED or UPDATE_FAILED and stays open, no field that has a value is blanked, and the new text carries no other cloud\'s name, email address, phone number, pricing or discount term. A refused proposal returns 400 and stores nothing.  A proposed change sent by one of the Co-sell Agent\'s own runs (one carrying runId) is one of its tries on the referral, and is also refused with 400 (a skip, not a failure) while an update applied to the referral waits on AWS\'s re-score -- until AWS changes the score or co-sell motion, or 48 hours after it was applied -- and after 3 tries with the same skill, until a person resets them. A proposal with no runId -- one a person asks for through chat or another MCP client -- is recorded but spends none of the agent\'s tries and is held to neither rule. A proposed change keeps only the fields whose value differs from the referral\'s (text compared ignoring case and spacing, lists in any order); when none is left nothing is stored and the call returns 200 with the unchanged state and a note starting \"no change\". A proposal whose predictedScore is lower than AWS\'s current score is not stored: the call returns 200 with the unchanged state and a note saying why. Every proposal and outcome is also recorded in the referral\'s metaInfo.partnerOpsRuns, which keeps the last 10.  To propose filing an AWS MPOPP funding application for the referral\'s deal, send kind fund-request with statusCode UPDATE_PROPOSED and the application in fundRequest.awsBenefitApplication, naming this referral\'s ACE opportunity in its AssociatedResources as an ARN (info.aceOpportunityV2.Arn; a bare id is refused), with the wallet\'s allocation ARN from ListFundingBenefits, and the alliance contact in PartnerContacts. Suger fills the deal\'s facts itself from the private offer the opportunity links, the opportunity and the wallet, replacing what the caller sent: the buyer AWS account, OfferId, ProductId, TotalContractValue, the credit (2% of the total contract value for new business, 1% for a renewal, as one code), Programs, FulfillmentTypes, Template, Program, ProjectType, CustomerConsidering, the customer\'s country and state, Name, ActivityName, BusinessDescription and fundRequest.summary; it is refused with 400 when the offer is not in Suger or names no buyer account. On a deal over $1M the credit is prefilled at 1%, creditConfirmationRequired is set, and the request never files itself: the approver confirms the amount. It waits in metaInfo.partnerOps.fundRequest, beside any referral change waiting in proposal, and replaces only an earlier fund request. Approving it files the application as the approver. It is refused with 400 when the opportunity already has a funding application in any status (drafts included), when the program is not MPOPP:Activate or MPOPP:Grow, or when the payload fails validation. It is also refused with 400 on fundRequest.awsBenefitApplication.BenefitApplicationDetails.OfferId, storing and filing nothing, unless the offer\'s AWS agreement, as Suger synced it, is active today: one that ended, was cancelled or is in another status says so and names the buyer\'s active renewal offer for the same product, or says there is no AWS renewal; one that has not started names its start date; for one of the Co-sell Agent\'s own runs, either refusal also sets metaInfo.partnerOps.retryAfterBySkill.mpopp-funding (to the start date, or a week on for an agreement that is over) and records a SKIPPED_NO_CHANGE run, spending no try. An offer Suger holds no agreement for is refused as well; the closed-deal, blank-field, never-share, 24-hour CRM-edit and re-score rules above apply only to referral changes, while the 3-tries-per-skill limit applies to both.
     * propose an AWS referral update for a person to approve
     * @param param the request object
     */
    public proposeCosellReferralUpdate(param: CosellApiProposeCosellReferralUpdateRequest, options?: ConfigurationOptions): Promise<CosellAgentReferralState> {
        return this.api.proposeCosellReferralUpdate(param.orgId, param.referralId, param.data,  options).toPromise();
    }

    /**
     * Search the org\'s connected AWS partners by name. Returns matching partner connections — each item has `id`, `name`, and `awsAccountId` — usable as `partnerId` when creating an outbound AWS co-sell referral.  AWS-only. For Azure / GCP, partner selection happens through different mechanisms.  Use this when: user is drafting an AWS co-sell referral and needs to pick which connected partner to share with.
     * Search AWS connected partners by name
     * @param param the request object
     */
    public searchPartnerConnectionsWithHttpInfo(param: CosellApiSearchPartnerConnectionsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<StructsPartnerConnectionSearchResult>>> {
        return this.api.searchPartnerConnectionsWithHttpInfo(param.orgId, param.query, param.limit,  options).toPromise();
    }

    /**
     * Search the org\'s connected AWS partners by name. Returns matching partner connections — each item has `id`, `name`, and `awsAccountId` — usable as `partnerId` when creating an outbound AWS co-sell referral.  AWS-only. For Azure / GCP, partner selection happens through different mechanisms.  Use this when: user is drafting an AWS co-sell referral and needs to pick which connected partner to share with.
     * Search AWS connected partners by name
     * @param param the request object
     */
    public searchPartnerConnections(param: CosellApiSearchPartnerConnectionsRequest, options?: ConfigurationOptions): Promise<Array<StructsPartnerConnectionSearchResult>> {
        return this.api.searchPartnerConnections(param.orgId, param.query, param.limit,  options).toPromise();
    }

    /**
     * Trigger a one-way sync for a specific referral. Controlled by `direction`: - OUTBOUND: CRM -> Suger -> Partner (push local changes to the cloud partner) - INBOUND (default): Partner -> Suger -> CRM (pull partner-side updates into Suger and CRM)  This is the primary way to push a Suger-side edit to the partner after calling UpdateCosellReferral, and to refresh Suger with the partner\'s latest stage/status for an inbound referral.  Side effect: for AWS / Azure / GCP, calls the partner API (AWS ACE / Azure Partner Center / GCP) and writes back to Suger DB + linked CRM record (Salesforce / HubSpot / Dynamics 365).  ORACLE (Oracle CCE): INBOUND re-reads the engagement from Oracle. OUTBOUND maps the linked Salesforce opportunity through the org\'s SALESFORCE -> ORACLE field mapping and, when it yields `outcome` WON or LOST on an engagement the partner accepted, reports that deal outcome to Oracle once; read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). When the mapping yields `contacts` (partner sales reps, e.g. from the Opportunity Owner), the reps Oracle does not have are appended; read `info.oracleCcePartnerContactsWrite.state`. Without a saved SALESFORCE -> ORACLE mapping, or a linked opportunity, OUTBOUND answers 400.  Cloud referrals (AWS / AZURE / GCP / ORACLE) only: a SUGER referral answers 400 naming the AI service operation SyncSugerCosellReferral, which synchronizes its linked CRM record.  Use this when: user wants to \"submit\", \"push\", \"refresh\", or \"sync\" one referral.
     * Sync a single co-sell referral with the partner / CRM
     * @param param the request object
     */
    public syncSingleReferralWithHttpInfo(param: CosellApiSyncSingleReferralRequest, options?: ConfigurationOptions): Promise<HttpInfo<OperationExecutionDetails>> {
        return this.api.syncSingleReferralWithHttpInfo(param.orgId, param.referralId, param.direction,  options).toPromise();
    }

    /**
     * Trigger a one-way sync for a specific referral. Controlled by `direction`: - OUTBOUND: CRM -> Suger -> Partner (push local changes to the cloud partner) - INBOUND (default): Partner -> Suger -> CRM (pull partner-side updates into Suger and CRM)  This is the primary way to push a Suger-side edit to the partner after calling UpdateCosellReferral, and to refresh Suger with the partner\'s latest stage/status for an inbound referral.  Side effect: for AWS / Azure / GCP, calls the partner API (AWS ACE / Azure Partner Center / GCP) and writes back to Suger DB + linked CRM record (Salesforce / HubSpot / Dynamics 365).  ORACLE (Oracle CCE): INBOUND re-reads the engagement from Oracle. OUTBOUND maps the linked Salesforce opportunity through the org\'s SALESFORCE -> ORACLE field mapping and, when it yields `outcome` WON or LOST on an engagement the partner accepted, reports that deal outcome to Oracle once; read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). When the mapping yields `contacts` (partner sales reps, e.g. from the Opportunity Owner), the reps Oracle does not have are appended; read `info.oracleCcePartnerContactsWrite.state`. Without a saved SALESFORCE -> ORACLE mapping, or a linked opportunity, OUTBOUND answers 400.  Cloud referrals (AWS / AZURE / GCP / ORACLE) only: a SUGER referral answers 400 naming the AI service operation SyncSugerCosellReferral, which synchronizes its linked CRM record.  Use this when: user wants to \"submit\", \"push\", \"refresh\", or \"sync\" one referral.
     * Sync a single co-sell referral with the partner / CRM
     * @param param the request object
     */
    public syncSingleReferral(param: CosellApiSyncSingleReferralRequest, options?: ConfigurationOptions): Promise<OperationExecutionDetails> {
        return this.api.syncSingleReferral(param.orgId, param.referralId, param.direction,  options).toPromise();
    }

    /**
     * Update fields of an existing co-sell referral. Used primarily for business field edits (amount, close date, contacts, etc.). Supports AWS / AZURE / GCP. A SUGER referral (shared with a partner company through Suger) is updated by the AI service operation UpdateSugerCosellReferral; this operation answers 400 naming it.  Send only the fields being changed (for AWS and AZURE this requires `merge=true`, see Partial updates below).  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED.  IMPORTANT: do not use this to fix a CREATE_FAILED referral (AWS/AZURE/GCP) -- it was never accepted by the partner, so there is nothing to update, and resubmitting has different validation rules than editing an existing one. Fetch the referral with GetCosellReferral and resubmit it by calling CreateCosellReferral again with the same `id`. For AWS this call is rejected with a 400 naming that fix.  IMPORTANT: For AWS the unified `status` is recomputed server-side from `info.aceOpportunityV2.lifeCycle`; passing a top-level `status` is not the way to drive state transitions. Instead, edit the partner-specific lifecycle fields and let the server derive `status`.  For AWS inbound referrals, sending a body with `info.aceEngagementInvitation` (and no `info.aceOpportunityV2`) triggers the accept/reject engagement-invitation flow.  For AWS / AZURE / GCP, a successful update pushes the change to the cloud partner by itself (the outbound sync starts automatically); do not call SyncSingleReferral afterwards. The one exception: when the org\'s referral approval process is on and the referral is not yet approved or submitted, the update is saved as a draft and nothing is sent until it is approved. Content updates to a CLOSED_WON / Launched or CLOSED_LOST AWS referral are accepted but not sent. A 200 means the change is saved, not that the partner accepted it: the response\'s `workflowID` is that push, so poll GetOperationV2 with it (URL-encoded) until its status leaves Running. Completed means the partner took the change; Failed means it refused, and the partner\'s reason is added to the referral\'s `errorMessages`.  Partial updates (AWS and AZURE): pass `merge=true` and send only the fields you are changing, plus `\"partner\"` (`AWS` or `AZURE`), which is always required. The body is merged onto the stored referral: a field you omit keeps its stored value, a field you send replaces it, and an explicit `null` clears it. Objects merge key by key; lists (contacts, solutions) are replaced whole, so send the complete list when you change one. `info.aceOpportunityV2.lifeCycle.reviewStatus` and `.stage` are the exception to the null rule: they cannot be cleared, and sending them as `null` keeps the stored value and does not empty them — the referral\'s status is derived from the review status, and an empty review status maps to `DELETED`. Sending the same field under two spellings (e.g. `lifeCycle` and `LifeCycle`) is rejected with 400. Merging covers the referral\'s top-level fields and the partner\'s own `info` sub-document (`info.aceOpportunityV2` for AWS, `info.microsoftReferralSet.self` for AZURE); other `info` sub-documents such as `aceEngagementInvitation` are not preserved by an update. `merge=true` is rejected with 400 when combined with `isLinkageUpdate=true`, and for engagement invitation accept/reject — send the full referral body for those. Without `merge=true` the body replaces the referral\'s stored content, so every field must be sent. AI agents and MCP clients should always use `merge=true`. An AI agent -- an org OAuth app token through the Suger MCP server -- cannot update AZURE referrals at all (see AZURE updates below). For AWS, an AI agent\'s update keeps only the opportunity fields whose value differs from the stored one (text compared ignoring case and spacing, lists in any order); when none is left nothing is saved and the call returns 200 with no body.  An AWS referral that AWS is still reviewing (status IN_REVIEW, `lifeCycle.reviewStatus` `Submitted` or `In review`) cannot be edited at all. The update is refused before anything is sent to ACE and before anything is written: the call returns 500 and its message ends with `cannot update opportunity, status: <reviewStatus>`, and the stored referral is left exactly as it was -- its status stays IN_REVIEW and nothing is added to `errorMessages`. Wait for the review to reach Approved or Action Required, then retry.  AZURE updates are refused for AI agents (an org OAuth client calling through the Suger MCP): the call returns 400 `AI agents cannot update AZURE referrals` with or without `merge=true`, because the AI-agent write rules exist for AWS only. A person using the Suger MCP with their own login is not affected.  AZURE updates: with `merge=true`, send only what changes under `info.microsoftReferralSet.self` (e.g. `{\"partner\":\"AZURE\",\"info\":{\"microsoftReferralSet\":{\"self\":{\"details\":{\"notes\":\"...\"}}}}}`); everything else keeps its stored value, including `status`, `substatus`, `salesStage`, `direction`, `customerProfile`, `consent` and the CRM links. The update does not change the unified `status` itself: it follows once the outbound sync has pushed the change to Partner Center. Without `merge=true` the body replaces: fetch the referral with GetCosellReferral, edit `info.microsoftReferralSet.self`, and send the whole referral back with `partner` AZURE. Either way, read-only fields (including `id`, `engagementId`, `type`, `eTag`, `organizationId`, `mpnId`, `expirationDateTime` and timestamps) keep their stored values whatever you send. `name`, `details`, `details.requirements`, `team` and `target` cannot be removed (400, including an explicit `null` with `merge=true`). In a full-replace body, `status`, `substatus` and `salesStage` must be echoed or the update is rejected -- a stored `salesStage` with none sent back fails as `Invalid sales stage \'\'`. `registrations` are preserved. `details.requirements` itself cannot be removed, but the `additionalRequirements.attributes` under it can: omit them and the solution area, conversation and marketplace intent are cleared without an error. Everything else a full-replace body omits is dropped: `customerProfile`, `consent` and `details.notes` are emptied, and the top-level CRM links (`salesforceOpportunityId`, `salesforceAccountId`, `salesforceReferralId`, `hubspotDealId`, `dynamics365OpportunityId`) are cleared. `direction`, `externalReferenceId` (your CRM cross-reference in Partner Center), `inviteContext` (the Microsoft assistance request on a co-sell), `qualification`, `campaignId` and `statusReason` are dropped too. Echo `direction` back exactly as the read returned it, Outgoing or Incoming -- the unified status is derived from it. That list is illustrative, not exhaustive: send back the body GetCosellReferral returned with your edit applied; do not assemble a minimal one. Note that the note field is `details.notes`; there is no `self.notes`, and a value sent there is silently discarded. Microsoft\'s copy of a co-sell (`info.microsoftReferralSet.connected`) is never changed by an update.  ORACLE referrals (Oracle CCE) mirror Oracle\'s engagement and cannot be edited. The only accepted update is the partner\'s irreversible accept or decline, sent as `info.oracleCceDecision` on a referral in `PENDING_ACCEPTANCE`: `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"ACCEPT\",\"salesReps\":[{\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primary\":true}]}}}` (at least one rep, exactly one primary, phone 7-15 digits after removing spaces, dashes, dots, brackets and a leading +) or `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"DECLINE\",\"reason\":\"...\"}}}`. Every other field in the body is ignored. 200 means Suger accepted the request, not that Oracle has; read `info.oracleCceDecision.state` (PENDING, then CONFIRMED, CONFLICT or FAILED) with GetCosellReferral. A decision already pending or confirmed, or a referral that is not pending acceptance, returns 409; a FAILED decision may be submitted again. Once Oracle shows the engagement accepted, the partner can report the deal outcome by hand with `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceOutcome\":{\"outcome\":\"WON\",\"notes\":\"...\"}}}` (WON or LOST, notes optional, at most 4000 characters); read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). An outcome is reported once: one already pending or settled, or an engagement Oracle does not show accepted, returns 409; a FAILED outcome may be submitted again. To add partner sales reps to an accepted engagement, send the reps wanted as `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceEngagement\":{\"contacts\":[{\"contactType\":\"PARTNER_SALES_REP\",\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primaryFlag\":true}]}}}`: Oracle can only append, so Suger sends just the reps (matched by email) Oracle does not have, and a rep marked primary that Oracle has but not as primary is appended again as primary; reps Oracle has that the list lacks, and other contact types, are left alone. At most one primary; each rep sent needs a name, a valid email and a phone of 7-15 digits; nothing new returns 400. Read `info.oracleCcePartnerContactsWrite.state` (PENDING, then CONFIRMED or FAILED); a write still pending, or an engagement Oracle does not show accepted, returns 409. Send only one of `oracleCceDecision`, `oracleCceOutcome` and `oracleCceEngagement.contacts`. When the referral approval process holds an outbound ORACLE referral as a DRAFT, an approver declines it or asks for changes with `{\"partner\":\"ORACLE\",\"approvalInfo\":{\"approvalStatus\":\"Declined\",\"message\":\"...\"}}` (or `\"Action Required\"`); the draft stays a DRAFT and nothing is sent to Oracle. Any other referral returns 400. `merge=true` returns 400, and AI agents cannot accept, decline, report an outcome or add sales reps (400).  Use this when: user wants to edit a cloud referral\'s fields, progress an AWS inbound referral via invitation accept/reject, or accept/decline an Oracle CCE referral.
     * Update a co-sell referral (incl. status / stage transitions)
     * @param param the request object
     */
    public updateCosellReferralWithHttpInfo(param: CosellApiUpdateCosellReferralRequest, options?: ConfigurationOptions): Promise<HttpInfo<OperationExecutionDetails>> {
        return this.api.updateCosellReferralWithHttpInfo(param.orgId, param.referralId, param.data, param.isLinkageUpdate, param.merge, param.agentSkillId, param.agentRunId,  options).toPromise();
    }

    /**
     * Update fields of an existing co-sell referral. Used primarily for business field edits (amount, close date, contacts, etc.). Supports AWS / AZURE / GCP. A SUGER referral (shared with a partner company through Suger) is updated by the AI service operation UpdateSugerCosellReferral; this operation answers 400 naming it.  Send only the fields being changed (for AWS and AZURE this requires `merge=true`, see Partial updates below).  Legal Suger unified status values (DB enum, UPPER_SNAKE_CASE): DRAFT, PENDING_CREATE, CREATE_FAILED, UPDATE_FAILED, IN_REVIEW, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, EXPIRED, CLOSED_WON, CLOSED_LOST, CLOSED_ERROR, REJECTED.  IMPORTANT: do not use this to fix a CREATE_FAILED referral (AWS/AZURE/GCP) -- it was never accepted by the partner, so there is nothing to update, and resubmitting has different validation rules than editing an existing one. Fetch the referral with GetCosellReferral and resubmit it by calling CreateCosellReferral again with the same `id`. For AWS this call is rejected with a 400 naming that fix.  IMPORTANT: For AWS the unified `status` is recomputed server-side from `info.aceOpportunityV2.lifeCycle`; passing a top-level `status` is not the way to drive state transitions. Instead, edit the partner-specific lifecycle fields and let the server derive `status`.  For AWS inbound referrals, sending a body with `info.aceEngagementInvitation` (and no `info.aceOpportunityV2`) triggers the accept/reject engagement-invitation flow.  For AWS / AZURE / GCP, a successful update pushes the change to the cloud partner by itself (the outbound sync starts automatically); do not call SyncSingleReferral afterwards. The one exception: when the org\'s referral approval process is on and the referral is not yet approved or submitted, the update is saved as a draft and nothing is sent until it is approved. Content updates to a CLOSED_WON / Launched or CLOSED_LOST AWS referral are accepted but not sent. A 200 means the change is saved, not that the partner accepted it: the response\'s `workflowID` is that push, so poll GetOperationV2 with it (URL-encoded) until its status leaves Running. Completed means the partner took the change; Failed means it refused, and the partner\'s reason is added to the referral\'s `errorMessages`.  Partial updates (AWS and AZURE): pass `merge=true` and send only the fields you are changing, plus `\"partner\"` (`AWS` or `AZURE`), which is always required. The body is merged onto the stored referral: a field you omit keeps its stored value, a field you send replaces it, and an explicit `null` clears it. Objects merge key by key; lists (contacts, solutions) are replaced whole, so send the complete list when you change one. `info.aceOpportunityV2.lifeCycle.reviewStatus` and `.stage` are the exception to the null rule: they cannot be cleared, and sending them as `null` keeps the stored value and does not empty them — the referral\'s status is derived from the review status, and an empty review status maps to `DELETED`. Sending the same field under two spellings (e.g. `lifeCycle` and `LifeCycle`) is rejected with 400. Merging covers the referral\'s top-level fields and the partner\'s own `info` sub-document (`info.aceOpportunityV2` for AWS, `info.microsoftReferralSet.self` for AZURE); other `info` sub-documents such as `aceEngagementInvitation` are not preserved by an update. `merge=true` is rejected with 400 when combined with `isLinkageUpdate=true`, and for engagement invitation accept/reject — send the full referral body for those. Without `merge=true` the body replaces the referral\'s stored content, so every field must be sent. AI agents and MCP clients should always use `merge=true`. An AI agent -- an org OAuth app token through the Suger MCP server -- cannot update AZURE referrals at all (see AZURE updates below). For AWS, an AI agent\'s update keeps only the opportunity fields whose value differs from the stored one (text compared ignoring case and spacing, lists in any order); when none is left nothing is saved and the call returns 200 with no body.  An AWS referral that AWS is still reviewing (status IN_REVIEW, `lifeCycle.reviewStatus` `Submitted` or `In review`) cannot be edited at all. The update is refused before anything is sent to ACE and before anything is written: the call returns 500 and its message ends with `cannot update opportunity, status: <reviewStatus>`, and the stored referral is left exactly as it was -- its status stays IN_REVIEW and nothing is added to `errorMessages`. Wait for the review to reach Approved or Action Required, then retry.  AZURE updates are refused for AI agents (an org OAuth client calling through the Suger MCP): the call returns 400 `AI agents cannot update AZURE referrals` with or without `merge=true`, because the AI-agent write rules exist for AWS only. A person using the Suger MCP with their own login is not affected.  AZURE updates: with `merge=true`, send only what changes under `info.microsoftReferralSet.self` (e.g. `{\"partner\":\"AZURE\",\"info\":{\"microsoftReferralSet\":{\"self\":{\"details\":{\"notes\":\"...\"}}}}}`); everything else keeps its stored value, including `status`, `substatus`, `salesStage`, `direction`, `customerProfile`, `consent` and the CRM links. The update does not change the unified `status` itself: it follows once the outbound sync has pushed the change to Partner Center. Without `merge=true` the body replaces: fetch the referral with GetCosellReferral, edit `info.microsoftReferralSet.self`, and send the whole referral back with `partner` AZURE. Either way, read-only fields (including `id`, `engagementId`, `type`, `eTag`, `organizationId`, `mpnId`, `expirationDateTime` and timestamps) keep their stored values whatever you send. `name`, `details`, `details.requirements`, `team` and `target` cannot be removed (400, including an explicit `null` with `merge=true`). In a full-replace body, `status`, `substatus` and `salesStage` must be echoed or the update is rejected -- a stored `salesStage` with none sent back fails as `Invalid sales stage \'\'`. `registrations` are preserved. `details.requirements` itself cannot be removed, but the `additionalRequirements.attributes` under it can: omit them and the solution area, conversation and marketplace intent are cleared without an error. Everything else a full-replace body omits is dropped: `customerProfile`, `consent` and `details.notes` are emptied, and the top-level CRM links (`salesforceOpportunityId`, `salesforceAccountId`, `salesforceReferralId`, `hubspotDealId`, `dynamics365OpportunityId`) are cleared. `direction`, `externalReferenceId` (your CRM cross-reference in Partner Center), `inviteContext` (the Microsoft assistance request on a co-sell), `qualification`, `campaignId` and `statusReason` are dropped too. Echo `direction` back exactly as the read returned it, Outgoing or Incoming -- the unified status is derived from it. That list is illustrative, not exhaustive: send back the body GetCosellReferral returned with your edit applied; do not assemble a minimal one. Note that the note field is `details.notes`; there is no `self.notes`, and a value sent there is silently discarded. Microsoft\'s copy of a co-sell (`info.microsoftReferralSet.connected`) is never changed by an update.  ORACLE referrals (Oracle CCE) mirror Oracle\'s engagement and cannot be edited. The only accepted update is the partner\'s irreversible accept or decline, sent as `info.oracleCceDecision` on a referral in `PENDING_ACCEPTANCE`: `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"ACCEPT\",\"salesReps\":[{\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primary\":true}]}}}` (at least one rep, exactly one primary, phone 7-15 digits after removing spaces, dashes, dots, brackets and a leading +) or `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceDecision\":{\"decision\":\"DECLINE\",\"reason\":\"...\"}}}`. Every other field in the body is ignored. 200 means Suger accepted the request, not that Oracle has; read `info.oracleCceDecision.state` (PENDING, then CONFIRMED, CONFLICT or FAILED) with GetCosellReferral. A decision already pending or confirmed, or a referral that is not pending acceptance, returns 409; a FAILED decision may be submitted again. Once Oracle shows the engagement accepted, the partner can report the deal outcome by hand with `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceOutcome\":{\"outcome\":\"WON\",\"notes\":\"...\"}}}` (WON or LOST, notes optional, at most 4000 characters); read `info.oracleCceOutcome.state` (PENDING, then CONFIRMED, CONFLICT or FAILED). An outcome is reported once: one already pending or settled, or an engagement Oracle does not show accepted, returns 409; a FAILED outcome may be submitted again. To add partner sales reps to an accepted engagement, send the reps wanted as `{\"partner\":\"ORACLE\",\"info\":{\"oracleCceEngagement\":{\"contacts\":[{\"contactType\":\"PARTNER_SALES_REP\",\"name\":\"...\",\"email\":\"...\",\"phone\":\"+1 415 555 0100\",\"primaryFlag\":true}]}}}`: Oracle can only append, so Suger sends just the reps (matched by email) Oracle does not have, and a rep marked primary that Oracle has but not as primary is appended again as primary; reps Oracle has that the list lacks, and other contact types, are left alone. At most one primary; each rep sent needs a name, a valid email and a phone of 7-15 digits; nothing new returns 400. Read `info.oracleCcePartnerContactsWrite.state` (PENDING, then CONFIRMED or FAILED); a write still pending, or an engagement Oracle does not show accepted, returns 409. Send only one of `oracleCceDecision`, `oracleCceOutcome` and `oracleCceEngagement.contacts`. When the referral approval process holds an outbound ORACLE referral as a DRAFT, an approver declines it or asks for changes with `{\"partner\":\"ORACLE\",\"approvalInfo\":{\"approvalStatus\":\"Declined\",\"message\":\"...\"}}` (or `\"Action Required\"`); the draft stays a DRAFT and nothing is sent to Oracle. Any other referral returns 400. `merge=true` returns 400, and AI agents cannot accept, decline, report an outcome or add sales reps (400).  Use this when: user wants to edit a cloud referral\'s fields, progress an AWS inbound referral via invitation accept/reject, or accept/decline an Oracle CCE referral.
     * Update a co-sell referral (incl. status / stage transitions)
     * @param param the request object
     */
    public updateCosellReferral(param: CosellApiUpdateCosellReferralRequest, options?: ConfigurationOptions): Promise<OperationExecutionDetails> {
        return this.api.updateCosellReferral(param.orgId, param.referralId, param.data, param.isLinkageUpdate, param.merge, param.agentSkillId, param.agentRunId,  options).toPromise();
    }

    /**
     * Validate a mapped marketplace opportunity against the partner-specific schema (AWS ACE / Azure Partner Center / GCP). Returns schema violations and missing required fields WITHOUT creating or submitting anything.  Use this when: you are about to create or update a referral and want to catch missing required fields first. Runs as a pre-flight check before calling CreateCosellReferral or BatchCreateCosellReferrals.  The response also carries `duplicateOpenReferrals`: referrals already in this organization, for the same partner, whose title matches the one being validated and whose status is not yet concluded. It does not change `valid` and does not block creation — two referrals can legitimately share a title, such as a renewal or a phased project. When the list is non-empty, tell the seller which referrals matched and ask whether to continue before calling CreateCosellReferral.  `opportunity` is the bare partner object, not a whole referral: for AWS the `info.aceOpportunityV2` value, for AZURE the `info.createMicrosoftReferralRequest` value, for GCP the `info.gcpOpportunityV2` value. The verdict is stricter than CreateCosellReferral: values create fills in for you (for AZURE: country, currency, phone and marketplace intent) are reported missing here, and `normalizedOpportunity` shows the filled-in result.  When validating a change to a referral that already exists, pass its `referralId` so that referral is not reported as a duplicate of itself. Omit `referralId` for a referral that does not exist yet.
     * Dry-run validate a co-sell referral against partner schema
     * @param param the request object
     */
    public validateReferralWithHttpInfo(param: CosellApiValidateReferralRequest, options?: ConfigurationOptions): Promise<HttpInfo<StructsValidateReferralResponse>> {
        return this.api.validateReferralWithHttpInfo(param.orgId, param.body,  options).toPromise();
    }

    /**
     * Validate a mapped marketplace opportunity against the partner-specific schema (AWS ACE / Azure Partner Center / GCP). Returns schema violations and missing required fields WITHOUT creating or submitting anything.  Use this when: you are about to create or update a referral and want to catch missing required fields first. Runs as a pre-flight check before calling CreateCosellReferral or BatchCreateCosellReferrals.  The response also carries `duplicateOpenReferrals`: referrals already in this organization, for the same partner, whose title matches the one being validated and whose status is not yet concluded. It does not change `valid` and does not block creation — two referrals can legitimately share a title, such as a renewal or a phased project. When the list is non-empty, tell the seller which referrals matched and ask whether to continue before calling CreateCosellReferral.  `opportunity` is the bare partner object, not a whole referral: for AWS the `info.aceOpportunityV2` value, for AZURE the `info.createMicrosoftReferralRequest` value, for GCP the `info.gcpOpportunityV2` value. The verdict is stricter than CreateCosellReferral: values create fills in for you (for AZURE: country, currency, phone and marketplace intent) are reported missing here, and `normalizedOpportunity` shows the filled-in result.  When validating a change to a referral that already exists, pass its `referralId` so that referral is not reported as a duplicate of itself. Omit `referralId` for a referral that does not exist yet.
     * Dry-run validate a co-sell referral against partner schema
     * @param param the request object
     */
    public validateReferral(param: CosellApiValidateReferralRequest, options?: ConfigurationOptions): Promise<StructsValidateReferralResponse> {
        return this.api.validateReferral(param.orgId, param.body,  options).toPromise();
    }

}

import { ObservableEntitlementApi } from "./ObservableAPI";
import { EntitlementApiRequestFactory, EntitlementApiResponseProcessor} from "../apis/EntitlementApi";

export interface EntitlementApiAddEntitlementCreditRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiaddEntitlementCredit
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiaddEntitlementCredit
     */
    entitlementId: string
    /**
     * RequestBody
     * @type AddEntitlementCreditParams
     * @memberof EntitlementApiaddEntitlementCredit
     */
    data: AddEntitlementCreditParams
}

export interface EntitlementApiAdjustEntitlementRenewalUpliftRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiadjustEntitlementRenewalUplift
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiadjustEntitlementRenewalUplift
     */
    entitlementId: string
    /**
     * Chosen uplift percentage
     * @type AwsRenewalAdjustUpliftInput
     * @memberof EntitlementApiadjustEntitlementRenewalUplift
     */
    body: AwsRenewalAdjustUpliftInput
}

export interface EntitlementApiApplyAddonToEntitlementRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiapplyAddonToEntitlement
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiapplyAddonToEntitlement
     */
    entitlementId: string
    /**
     * RequestBody
     * @type BillingAddonRecord
     * @memberof EntitlementApiapplyAddonToEntitlement
     */
    data: BillingAddonRecord
}

export interface EntitlementApiApproveEntitlementRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiapproveEntitlement
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiapproveEntitlement
     */
    entitlementId: string
}

export interface EntitlementApiCancelEntitlementRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApicancelEntitlement
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApicancelEntitlement
     */
    entitlementId: string
    /**
     * Cancellation request body — reasonCode is required for AWS entitlements; ignored for Azure
     * @type EntitlementCancellationRequestInput
     * @memberof EntitlementApicancelEntitlement
     */
    data?: EntitlementCancellationRequestInput
}

export interface EntitlementApiCreateBillingRefundRequestsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApicreateBillingRefundRequests
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApicreateBillingRefundRequests
     */
    entitlementId: string
    /**
     * RequestBody
     * @type CreateBillingRefundRequestsRequest
     * @memberof EntitlementApicreateBillingRefundRequests
     */
    data: CreateBillingRefundRequestsRequest
}

export interface EntitlementApiCreateEntitlementRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApicreateEntitlement
     */
    orgId: string
    /**
     * RequestBody
     * @type CreateEntitlementParams
     * @memberof EntitlementApicreateEntitlement
     */
    data: CreateEntitlementParams
}

export interface EntitlementApiDeleteEntitlementTermRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApideleteEntitlementTerm
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApideleteEntitlementTerm
     */
    entitlementId: string
    /**
     * Entitlement Term ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApideleteEntitlementTerm
     */
    entitlementTermId: string
}

export interface EntitlementApiDivideEntitlementCommitRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApidivideEntitlementCommit
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApidivideEntitlementCommit
     */
    entitlementId: string
    /**
     * RequestBody
     * @type DivideEntitlementCommitParams
     * @memberof EntitlementApidivideEntitlementCommit
     */
    data: DivideEntitlementCommitParams
}

export interface EntitlementApiGetEntitlementRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApigetEntitlement
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApigetEntitlement
     */
    entitlementId: string
}

export interface EntitlementApiGetEntitlementPdfRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApigetEntitlementPdf
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApigetEntitlementPdf
     */
    entitlementId: string
}

export interface EntitlementApiGetEntitlementRenewalDraftOfferRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApigetEntitlementRenewalDraftOffer
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApigetEntitlementRenewalDraftOffer
     */
    entitlementId: string
}

export interface EntitlementApiGetEntitlementTermRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApigetEntitlementTerm
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApigetEntitlementTerm
     */
    entitlementId: string
    /**
     * Entitlement Term ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApigetEntitlementTerm
     */
    entitlementTermId: string
}

export interface EntitlementApiListBillingRefundInvoicesRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistBillingRefundInvoices
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistBillingRefundInvoices
     */
    entitlementId: string
    /**
     * Billing term\&#39;s marketplace agreement id; defaults to the current term
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistBillingRefundInvoices
     */
    agreementId?: string
}

export interface EntitlementApiListBillingRefundRequestsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistBillingRefundRequests
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistBillingRefundRequests
     */
    entitlementId: string
    /**
     * Number of items per page (default 10, max 200)
     * Defaults to: undefined
     * @type number
     * @memberof EntitlementApilistBillingRefundRequests
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof EntitlementApilistBillingRefundRequests
     */
    pageNumber?: number
    /**
     * LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistBillingRefundRequests
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,status:asc\&#39; or \&#39;-creation_time,status\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistBillingRefundRequests
     */
    s?: string
}

export interface EntitlementApiListEntitlementCancellationRequestsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlementCancellationRequests
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlementCancellationRequests
     */
    entitlementId: string
    /**
     * Number of items per page (default 10, max 200)
     * Defaults to: undefined
     * @type number
     * @memberof EntitlementApilistEntitlementCancellationRequests
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof EntitlementApilistEntitlementCancellationRequests
     */
    pageNumber?: number
    /**
     * LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlementCancellationRequests
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;created_at:desc,status:asc\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlementCancellationRequests
     */
    s?: string
}

export interface EntitlementApiListEntitlementTermsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlementTerms
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlementTerms
     */
    entitlementId: string
}

export interface EntitlementApiListEntitlementsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    orgId: string
    /**
     * filter by partner
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    partner?: string
    /**
     * filter by productId
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    productId?: string
    /**
     * filter by offerId
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    offerId?: string
    /**
     * filter by buyerId
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    buyerId?: string
    /**
     * filter by externalId
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    externalId?: string
    /**
     * filter by awsAccountId of the entitlement buyer
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    awsAccountId?: string
    /**
     * filter by hubspotDealId
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    hubspotDealId?: string
    /**
     * filter by salesforceOpportunityId
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    salesforceOpportunityId?: string
    /**
     * filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces)
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApilistEntitlements
     */
    dynamics365OpportunityId?: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof EntitlementApilistEntitlements
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof EntitlementApilistEntitlements
     */
    offset?: number
}

export interface EntitlementApiOptOutEntitlementRenewalRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApioptOutEntitlementRenewal
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApioptOutEntitlementRenewal
     */
    entitlementId: string
}

export interface EntitlementApiQueryEntitlementsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiqueryEntitlements
     */
    orgId: string
    /**
     * Number of items per page (default 10, max 1000)
     * Defaults to: undefined
     * @type number
     * @memberof EntitlementApiqueryEntitlements
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof EntitlementApiqueryEntitlements
     */
    pageNumber?: number
    /**
     * LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiqueryEntitlements
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,product_id:asc\&#39; or \&#39;-creation_time,product_id\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiqueryEntitlements
     */
    s?: string
}

export interface EntitlementApiScheduleEntitlementCancellationRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApischeduleEntitlementCancellation
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApischeduleEntitlementCancellation
     */
    entitlementId: string
    /**
     * RequestBody
     * @type CancellationSchedule
     * @memberof EntitlementApischeduleEntitlementCancellation
     */
    data: CancellationSchedule
}

export interface EntitlementApiUnscheduleEntitlementCancellationRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiunscheduleEntitlementCancellation
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiunscheduleEntitlementCancellation
     */
    entitlementId: string
}

export interface EntitlementApiUpdateEntitlementMetaInfoRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiupdateEntitlementMetaInfo
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiupdateEntitlementMetaInfo
     */
    entitlementId: string
    /**
     * Entitlement meta info to update
     * @type WorkloadMetaInfo
     * @memberof EntitlementApiupdateEntitlementMetaInfo
     */
    data: WorkloadMetaInfo
}

export interface EntitlementApiUpdateEntitlementNameRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiupdateEntitlementName
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiupdateEntitlementName
     */
    entitlementId: string
    /**
     * UpdateEntitlementNameParams
     * @type LibUpdateEntitlementNameParams
     * @memberof EntitlementApiupdateEntitlementName
     */
    data: LibUpdateEntitlementNameParams
}

export interface EntitlementApiUpdateEntitlementPriceModelRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiupdateEntitlementPriceModel
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiupdateEntitlementPriceModel
     */
    entitlementId: string
    /**
     * Entitlement price model update params
     * @type UpdateEntitlementPriceModelParams
     * @memberof EntitlementApiupdateEntitlementPriceModel
     */
    data: UpdateEntitlementPriceModelParams
}

export interface EntitlementApiUpdateEntitlementSeatRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiupdateEntitlementSeat
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiupdateEntitlementSeat
     */
    entitlementId: string
    /**
     * New seat number
     * Defaults to: undefined
     * @type number
     * @memberof EntitlementApiupdateEntitlementSeat
     */
    newSeat: number
}

export interface EntitlementApiWithdrawEntitlementCancellationRequestRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiwithdrawEntitlementCancellationRequest
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiwithdrawEntitlementCancellationRequest
     */
    entitlementId: string
    /**
     * Withdraw request body
     * @type EntitlementCancellationRequestWithdraw
     * @memberof EntitlementApiwithdrawEntitlementCancellationRequest
     */
    data: EntitlementCancellationRequestWithdraw
}

export class ObjectEntitlementApi {
    private api: ObservableEntitlementApi

    public constructor(configuration: Configuration, requestFactory?: EntitlementApiRequestFactory, responseProcessor?: EntitlementApiResponseProcessor) {
        this.api = new ObservableEntitlementApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Add the credit amount to the given Entitlement. The credit amount is accumulated & saved in the current Entitlement Term of the given Entitlement.
     * add entitlement credit
     * @param param the request object
     */
    public addEntitlementCreditWithHttpInfo(param: EntitlementApiAddEntitlementCreditRequest, options?: ConfigurationOptions): Promise<HttpInfo<AddEntitlementCreditResponse>> {
        return this.api.addEntitlementCreditWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Add the credit amount to the given Entitlement. The credit amount is accumulated & saved in the current Entitlement Term of the given Entitlement.
     * add entitlement credit
     * @param param the request object
     */
    public addEntitlementCredit(param: EntitlementApiAddEntitlementCreditRequest, options?: ConfigurationOptions): Promise<AddEntitlementCreditResponse> {
        return this.api.addEntitlementCredit(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Reprice the pending renewal offer to a seller-chosen in-range uplift (AWS). Runs asynchronously; returns the entitlement.
     * Adjust the renewal uplift for an entitlement
     * @param param the request object
     */
    public adjustEntitlementRenewalUpliftWithHttpInfo(param: EntitlementApiAdjustEntitlementRenewalUpliftRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.adjustEntitlementRenewalUpliftWithHttpInfo(param.orgId, param.entitlementId, param.body,  options).toPromise();
    }

    /**
     * Reprice the pending renewal offer to a seller-chosen in-range uplift (AWS). Runs asynchronously; returns the entitlement.
     * Adjust the renewal uplift for an entitlement
     * @param param the request object
     */
    public adjustEntitlementRenewalUplift(param: EntitlementApiAdjustEntitlementRenewalUpliftRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.adjustEntitlementRenewalUplift(param.orgId, param.entitlementId, param.body,  options).toPromise();
    }

    /**
     * Apply one billing addon to the given Entitlement. The entitlement status must be ACTIVE.
     * apply addon to entitlement
     * @param param the request object
     */
    public applyAddonToEntitlementWithHttpInfo(param: EntitlementApiApplyAddonToEntitlementRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.applyAddonToEntitlementWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Apply one billing addon to the given Entitlement. The entitlement status must be ACTIVE.
     * apply addon to entitlement
     * @param param the request object
     */
    public applyAddonToEntitlement(param: EntitlementApiApplyAddonToEntitlementRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.applyAddonToEntitlement(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Approve the given Entitlement. Only applicable to the Azure or GCP Entitlements with the status of \"PENDING_START\". Return 200 if the entitlement is already active.
     * approve entitlement
     * @param param the request object
     */
    public approveEntitlementWithHttpInfo(param: EntitlementApiApproveEntitlementRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.approveEntitlementWithHttpInfo(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Approve the given Entitlement. Only applicable to the Azure or GCP Entitlements with the status of \"PENDING_START\". Return 200 if the entitlement is already active.
     * approve entitlement
     * @param param the request object
     */
    public approveEntitlement(param: EntitlementApiApproveEntitlementRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.approveEntitlement(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Cancel the active subscription. Azure cancels immediately (no body); AWS submits a cancellation request and requires a JSON body with reasonCode.
     * cancel entitlement
     * @param param the request object
     */
    public cancelEntitlementWithHttpInfo(param: EntitlementApiCancelEntitlementRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.cancelEntitlementWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Cancel the active subscription. Azure cancels immediately (no body); AWS submits a cancellation request and requires a JSON body with reasonCode.
     * cancel entitlement
     * @param param the request object
     */
    public cancelEntitlement(param: EntitlementApiCancelEntitlementRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.cancelEntitlement(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Request AWS Marketplace refunds (billing adjustments) on invoices of an AWS entitlement. Each item refunds part or all of one invoice; call ListBillingRefundInvoices first to find the invoices and the most each one allows.  - `items`: 1 to 5 entries, each with `originalInvoiceId` and `adjustmentAmount` (greater than 0, before tax, and no more than the invoice\'s `maxAdjustmentAmount`). `agreementId` names the billing term the invoice belongs to; omit it for the current term. `currencyCode` defaults to the entitlement\'s currency. The same invoice id may appear under two different billing terms, but not twice under one. - `reasonCode` (required): one of INCORRECT_TERMS_ACCEPTED, INCORRECT_METERING, TEST_ENVIRONMENT_CHARGES, ALTERNATIVE_PROCUREMENT_CHANNEL, UNINTENDED_RENEWAL, BUYER_DISSATISFACTION, OTHER. - `description`: required when `reasonCode` is OTHER; at most 500 characters of letters, digits, spaces, line breaks and `-`, `!`, `?`, `.`.  An AWS entitlement can be adjusted whatever its status, including a cancelled or expired agreement; AWS decides per invoice, and a request AWS refuses ends SUBMIT_FAILED or FAILED, with AWS\'s message when AWS gives one. A deleted entitlement returns 404. Invoices issued by AWS EMEA SARL (`kycRefundRestricted` in ListBillingRefundInvoices) are rejected: AWS requires a KYC-verified user with MFA, so adjust them in the AWS Marketplace console. An invoice that already has an adjustment in progress is rejected too.  The call returns the created requests in status DRAFT and submits them to AWS in the background. Read their progress with ListBillingRefundRequests: PENDING_SUBMIT, then PENDING once AWS accepts the request (or SUBMIT_FAILED), then COMPLETED or FAILED. A refund AWS has processed cannot be undone.
     * create billing refund requests
     * @param param the request object
     */
    public createBillingRefundRequestsWithHttpInfo(param: EntitlementApiCreateBillingRefundRequestsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<OrmBillingRefundRequest>>> {
        return this.api.createBillingRefundRequestsWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Request AWS Marketplace refunds (billing adjustments) on invoices of an AWS entitlement. Each item refunds part or all of one invoice; call ListBillingRefundInvoices first to find the invoices and the most each one allows.  - `items`: 1 to 5 entries, each with `originalInvoiceId` and `adjustmentAmount` (greater than 0, before tax, and no more than the invoice\'s `maxAdjustmentAmount`). `agreementId` names the billing term the invoice belongs to; omit it for the current term. `currencyCode` defaults to the entitlement\'s currency. The same invoice id may appear under two different billing terms, but not twice under one. - `reasonCode` (required): one of INCORRECT_TERMS_ACCEPTED, INCORRECT_METERING, TEST_ENVIRONMENT_CHARGES, ALTERNATIVE_PROCUREMENT_CHANNEL, UNINTENDED_RENEWAL, BUYER_DISSATISFACTION, OTHER. - `description`: required when `reasonCode` is OTHER; at most 500 characters of letters, digits, spaces, line breaks and `-`, `!`, `?`, `.`.  An AWS entitlement can be adjusted whatever its status, including a cancelled or expired agreement; AWS decides per invoice, and a request AWS refuses ends SUBMIT_FAILED or FAILED, with AWS\'s message when AWS gives one. A deleted entitlement returns 404. Invoices issued by AWS EMEA SARL (`kycRefundRestricted` in ListBillingRefundInvoices) are rejected: AWS requires a KYC-verified user with MFA, so adjust them in the AWS Marketplace console. An invoice that already has an adjustment in progress is rejected too.  The call returns the created requests in status DRAFT and submits them to AWS in the background. Read their progress with ListBillingRefundRequests: PENDING_SUBMIT, then PENDING once AWS accepts the request (or SUBMIT_FAILED), then COMPLETED or FAILED. A refund AWS has processed cannot be undone.
     * create billing refund requests
     * @param param the request object
     */
    public createBillingRefundRequests(param: EntitlementApiCreateBillingRefundRequestsRequest, options?: ConfigurationOptions): Promise<Array<OrmBillingRefundRequest>> {
        return this.api.createBillingRefundRequests(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Create a new entitlement for the given buyer & offer. Only applicable to non cloud billing partners.
     * create entitlement
     * @param param the request object
     */
    public createEntitlementWithHttpInfo(param: EntitlementApiCreateEntitlementRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.createEntitlementWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a new entitlement for the given buyer & offer. Only applicable to non cloud billing partners.
     * create entitlement
     * @param param the request object
     */
    public createEntitlement(param: EntitlementApiCreateEntitlementRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.createEntitlement(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Delete the entitlement term by the given entitlement ID and entitlement term ID. Only allow to delete the divided entitlement term.
     * delete entitlement term
     * @param param the request object
     */
    public deleteEntitlementTermWithHttpInfo(param: EntitlementApiDeleteEntitlementTermRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.deleteEntitlementTermWithHttpInfo(param.orgId, param.entitlementId, param.entitlementTermId,  options).toPromise();
    }

    /**
     * Delete the entitlement term by the given entitlement ID and entitlement term ID. Only allow to delete the divided entitlement term.
     * delete entitlement term
     * @param param the request object
     */
    public deleteEntitlementTerm(param: EntitlementApiDeleteEntitlementTermRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.deleteEntitlementTerm(param.orgId, param.entitlementId, param.entitlementTermId,  options).toPromise();
    }

    /**
     * Divide the commit equally from the given entitlement into sub entitlement terms based on the given time periods.
     * divide entitlement commit
     * @param param the request object
     */
    public divideEntitlementCommitWithHttpInfo(param: EntitlementApiDivideEntitlementCommitRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.divideEntitlementCommitWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Divide the commit equally from the given entitlement into sub entitlement terms based on the given time periods.
     * divide entitlement commit
     * @param param the request object
     */
    public divideEntitlementCommit(param: EntitlementApiDivideEntitlementCommitRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.divideEntitlementCommit(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Get the entitlement by ID.
     * get entitlement
     * @param param the request object
     */
    public getEntitlementWithHttpInfo(param: EntitlementApiGetEntitlementRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.getEntitlementWithHttpInfo(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Get the entitlement by ID.
     * get entitlement
     * @param param the request object
     */
    public getEntitlement(param: EntitlementApiGetEntitlementRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.getEntitlement(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Returns a presigned S3 URL for the agreement PDF of the given AWS entitlement. The URL is valid for 24 hours. Returns 404 if no agreement PDF has been synced yet.
     * get entitlement agreement PDF
     * @param param the request object
     */
    public getEntitlementPdfWithHttpInfo(param: EntitlementApiGetEntitlementPdfRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.getEntitlementPdfWithHttpInfo(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Returns a presigned S3 URL for the agreement PDF of the given AWS entitlement. The URL is valid for 24 hours. Returns 404 if no agreement PDF has been synced yet.
     * get entitlement agreement PDF
     * @param param the request object
     */
    public getEntitlementPdf(param: EntitlementApiGetEntitlementPdfRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.getEntitlementPdf(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Return the pending draft renewal offer as a WorkloadOffer so the seller can resume editing it (AWS). 404 when there is no draft.
     * Get the draft renewal offer for an entitlement
     * @param param the request object
     */
    public getEntitlementRenewalDraftOfferWithHttpInfo(param: EntitlementApiGetEntitlementRenewalDraftOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadOffer>> {
        return this.api.getEntitlementRenewalDraftOfferWithHttpInfo(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Return the pending draft renewal offer as a WorkloadOffer so the seller can resume editing it (AWS). 404 when there is no draft.
     * Get the draft renewal offer for an entitlement
     * @param param the request object
     */
    public getEntitlementRenewalDraftOffer(param: EntitlementApiGetEntitlementRenewalDraftOfferRequest, options?: ConfigurationOptions): Promise<WorkloadOffer> {
        return this.api.getEntitlementRenewalDraftOffer(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Get the entitlement term by ID.
     * get entitlement term
     * @param param the request object
     */
    public getEntitlementTermWithHttpInfo(param: EntitlementApiGetEntitlementTermRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlementTerm>> {
        return this.api.getEntitlementTermWithHttpInfo(param.orgId, param.entitlementId, param.entitlementTermId,  options).toPromise();
    }

    /**
     * Get the entitlement term by ID.
     * get entitlement term
     * @param param the request object
     */
    public getEntitlementTerm(param: EntitlementApiGetEntitlementTermRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlementTerm> {
        return this.api.getEntitlementTerm(param.orgId, param.entitlementId, param.entitlementTermId,  options).toPromise();
    }

    /**
     * List the invoices of an AWS entitlement that can still be refunded, for one billing term. Use it to pick the `invoiceId`, `agreementId` and amount for CreateBillingRefundRequests.  Each invoice carries `maxAdjustmentAmount`, the most that can still be refunded on it before tax; only invoices with an amount left are listed. An invoice with `kycRefundRestricted` true was issued by AWS EMEA SARL: AWS requires a KYC-verified user with MFA to refund it, so it cannot be refunded through this API and has to be adjusted in the AWS Marketplace console.  `agreementId` selects the billing term and must be one of this entitlement\'s terms; omit it for the current term. Billing adjustments are AWS only; any other entitlement returns 400. The entitlement\'s status does not matter: AWS decides per invoice which invoices can still be adjusted, including on a cancelled or expired agreement. A deleted entitlement returns 404.
     * list refundable invoices
     * @param param the request object
     */
    public listBillingRefundInvoicesWithHttpInfo(param: EntitlementApiListBillingRefundInvoicesRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<RefundableInvoice>>> {
        return this.api.listBillingRefundInvoicesWithHttpInfo(param.orgId, param.entitlementId, param.agreementId,  options).toPromise();
    }

    /**
     * List the invoices of an AWS entitlement that can still be refunded, for one billing term. Use it to pick the `invoiceId`, `agreementId` and amount for CreateBillingRefundRequests.  Each invoice carries `maxAdjustmentAmount`, the most that can still be refunded on it before tax; only invoices with an amount left are listed. An invoice with `kycRefundRestricted` true was issued by AWS EMEA SARL: AWS requires a KYC-verified user with MFA to refund it, so it cannot be refunded through this API and has to be adjusted in the AWS Marketplace console.  `agreementId` selects the billing term and must be one of this entitlement\'s terms; omit it for the current term. Billing adjustments are AWS only; any other entitlement returns 400. The entitlement\'s status does not matter: AWS decides per invoice which invoices can still be adjusted, including on a cancelled or expired agreement. A deleted entitlement returns 404.
     * list refundable invoices
     * @param param the request object
     */
    public listBillingRefundInvoices(param: EntitlementApiListBillingRefundInvoicesRequest, options?: ConfigurationOptions): Promise<Array<RefundableInvoice>> {
        return this.api.listBillingRefundInvoices(param.orgId, param.entitlementId, param.agreementId,  options).toPromise();
    }

    /**
     * List the refund requests of an entitlement, newest first, with filtering, sorting and pagination using the CRUD query language.  Use it to follow requests made with CreateBillingRefundRequests: `status` is DRAFT when created, PENDING_SUBMIT while it is being sent to AWS, SUBMIT_FAILED if AWS refused it, PENDING once AWS accepted it, then COMPLETED or FAILED when AWS has processed it.
     * list billing refund requests
     * @param param the request object
     */
    public listBillingRefundRequestsWithHttpInfo(param: EntitlementApiListBillingRefundRequestsRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseOrmBillingRefundRequest>> {
        return this.api.listBillingRefundRequestsWithHttpInfo(param.orgId, param.entitlementId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * List the refund requests of an entitlement, newest first, with filtering, sorting and pagination using the CRUD query language.  Use it to follow requests made with CreateBillingRefundRequests: `status` is DRAFT when created, PENDING_SUBMIT while it is being sent to AWS, SUBMIT_FAILED if AWS refused it, PENDING once AWS accepted it, then COMPLETED or FAILED when AWS has processed it.
     * list billing refund requests
     * @param param the request object
     */
    public listBillingRefundRequests(param: EntitlementApiListBillingRefundRequestsRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseOrmBillingRefundRequest> {
        return this.api.listBillingRefundRequests(param.orgId, param.entitlementId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * List entitlement cancellation requests with filtering, sorting, and pagination.
     * list entitlement cancellation requests
     * @param param the request object
     */
    public listEntitlementCancellationRequestsWithHttpInfo(param: EntitlementApiListEntitlementCancellationRequestsRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseOrmEntitlementCancellationRequest>> {
        return this.api.listEntitlementCancellationRequestsWithHttpInfo(param.orgId, param.entitlementId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * List entitlement cancellation requests with filtering, sorting, and pagination.
     * list entitlement cancellation requests
     * @param param the request object
     */
    public listEntitlementCancellationRequests(param: EntitlementApiListEntitlementCancellationRequestsRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseOrmEntitlementCancellationRequest> {
        return this.api.listEntitlementCancellationRequests(param.orgId, param.entitlementId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * List all Entitlement Terms of the given Entitlement.
     * list entitlement terms
     * @param param the request object
     */
    public listEntitlementTermsWithHttpInfo(param: EntitlementApiListEntitlementTermsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<WorkloadEntitlementTerm>>> {
        return this.api.listEntitlementTermsWithHttpInfo(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * List all Entitlement Terms of the given Entitlement.
     * list entitlement terms
     * @param param the request object
     */
    public listEntitlementTerms(param: EntitlementApiListEntitlementTermsRequest, options?: ConfigurationOptions): Promise<Array<WorkloadEntitlementTerm>> {
        return this.api.listEntitlementTerms(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * List entitlements under the given organization with pagination and optional filters. NOTE: limit defaults to 1000 — always pass one. Use QueryEntitlements when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.
     * list entitlements
     * @param param the request object
     */
    public listEntitlementsWithHttpInfo(param: EntitlementApiListEntitlementsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<WorkloadEntitlement>>> {
        return this.api.listEntitlementsWithHttpInfo(param.orgId, param.partner, param.productId, param.offerId, param.buyerId, param.externalId, param.awsAccountId, param.hubspotDealId, param.salesforceOpportunityId, param.dynamics365OpportunityId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List entitlements under the given organization with pagination and optional filters. NOTE: limit defaults to 1000 — always pass one. Use QueryEntitlements when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.
     * list entitlements
     * @param param the request object
     */
    public listEntitlements(param: EntitlementApiListEntitlementsRequest, options?: ConfigurationOptions): Promise<Array<WorkloadEntitlement>> {
        return this.api.listEntitlements(param.orgId, param.partner, param.productId, param.offerId, param.buyerId, param.externalId, param.awsAccountId, param.hubspotDealId, param.salesforceOpportunityId, param.dynamics365OpportunityId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Expire the pending renewal offer so the agreement does not auto-renew (AWS). Runs asynchronously; returns the entitlement.
     * Opt out of auto-renewal for an entitlement
     * @param param the request object
     */
    public optOutEntitlementRenewalWithHttpInfo(param: EntitlementApiOptOutEntitlementRenewalRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.optOutEntitlementRenewalWithHttpInfo(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Expire the pending renewal offer so the agreement does not auto-renew (AWS). Runs asynchronously; returns the entitlement.
     * Opt out of auto-renewal for an entitlement
     * @param param the request object
     */
    public optOutEntitlementRenewal(param: EntitlementApiOptOutEntitlementRenewalRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.optOutEntitlementRenewal(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Query entitlements with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query entitlements
     * @param param the request object
     */
    public queryEntitlementsWithHttpInfo(param: EntitlementApiQueryEntitlementsRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseOrmWorkloadEntitlement>> {
        return this.api.queryEntitlementsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * Query entitlements with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query entitlements
     * @param param the request object
     */
    public queryEntitlements(param: EntitlementApiQueryEntitlementsRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseOrmWorkloadEntitlement> {
        return this.api.queryEntitlements(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * Schedule the cancellation of the given Entitlement.
     * schedule entitlement cancellation
     * @param param the request object
     */
    public scheduleEntitlementCancellationWithHttpInfo(param: EntitlementApiScheduleEntitlementCancellationRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.scheduleEntitlementCancellationWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Schedule the cancellation of the given Entitlement.
     * schedule entitlement cancellation
     * @param param the request object
     */
    public scheduleEntitlementCancellation(param: EntitlementApiScheduleEntitlementCancellationRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.scheduleEntitlementCancellation(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Unschedule the cancellation of the given Entitlement.
     * unschedule entitlement cancellation
     * @param param the request object
     */
    public unscheduleEntitlementCancellationWithHttpInfo(param: EntitlementApiUnscheduleEntitlementCancellationRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.unscheduleEntitlementCancellationWithHttpInfo(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Unschedule the cancellation of the given Entitlement.
     * unschedule entitlement cancellation
     * @param param the request object
     */
    public unscheduleEntitlementCancellation(param: EntitlementApiUnscheduleEntitlementCancellationRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.unscheduleEntitlementCancellation(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Update the meta info of the given entitlement.
     * update entitlement meta info
     * @param param the request object
     */
    public updateEntitlementMetaInfoWithHttpInfo(param: EntitlementApiUpdateEntitlementMetaInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadMetaInfo>> {
        return this.api.updateEntitlementMetaInfoWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Update the meta info of the given entitlement.
     * update entitlement meta info
     * @param param the request object
     */
    public updateEntitlementMetaInfo(param: EntitlementApiUpdateEntitlementMetaInfoRequest, options?: ConfigurationOptions): Promise<WorkloadMetaInfo> {
        return this.api.updateEntitlementMetaInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Update the name of the given Entitlement.
     * update entitlement name
     * @param param the request object
     */
    public updateEntitlementNameWithHttpInfo(param: EntitlementApiUpdateEntitlementNameRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.updateEntitlementNameWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Update the name of the given Entitlement.
     * update entitlement name
     * @param param the request object
     */
    public updateEntitlementName(param: EntitlementApiUpdateEntitlementNameRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.updateEntitlementName(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Update the price model of the given entitlement, such as recurring commits, billable dimensions. Only applicable to non cloud billing partners.
     * update entitlement price model
     * @param param the request object
     */
    public updateEntitlementPriceModelWithHttpInfo(param: EntitlementApiUpdateEntitlementPriceModelRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.updateEntitlementPriceModelWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Update the price model of the given entitlement, such as recurring commits, billable dimensions. Only applicable to non cloud billing partners.
     * update entitlement price model
     * @param param the request object
     */
    public updateEntitlementPriceModel(param: EntitlementApiUpdateEntitlementPriceModelRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.updateEntitlementPriceModel(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Update the seat number for the active AZURE subscription.
     * update seat for the active AZURE subscription
     * @param param the request object
     */
    public updateEntitlementSeatWithHttpInfo(param: EntitlementApiUpdateEntitlementSeatRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.updateEntitlementSeatWithHttpInfo(param.orgId, param.entitlementId, param.newSeat,  options).toPromise();
    }

    /**
     * Update the seat number for the active AZURE subscription.
     * update seat for the active AZURE subscription
     * @param param the request object
     */
    public updateEntitlementSeat(param: EntitlementApiUpdateEntitlementSeatRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.updateEntitlementSeat(param.orgId, param.entitlementId, param.newSeat,  options).toPromise();
    }

    /**
     * Withdraw an entitlement cancellation request.
     * withdraw entitlement cancellation request
     * @param param the request object
     */
    public withdrawEntitlementCancellationRequestWithHttpInfo(param: EntitlementApiWithdrawEntitlementCancellationRequestRequest, options?: ConfigurationOptions): Promise<HttpInfo<OrmEntitlementCancellationRequest>> {
        return this.api.withdrawEntitlementCancellationRequestWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Withdraw an entitlement cancellation request.
     * withdraw entitlement cancellation request
     * @param param the request object
     */
    public withdrawEntitlementCancellationRequest(param: EntitlementApiWithdrawEntitlementCancellationRequestRequest, options?: ConfigurationOptions): Promise<OrmEntitlementCancellationRequest> {
        return this.api.withdrawEntitlementCancellationRequest(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

}

import { ObservableFundingApi } from "./ObservableAPI";
import { FundingApiRequestFactory, FundingApiResponseProcessor} from "../apis/FundingApi";

export interface FundingApiAttachFundingApplicationFileRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApiattachFundingApplicationFile
     */
    orgId: string
    /**
     * Funding Application ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApiattachFundingApplicationFile
     */
    fundingApplicationId: string
    /**
     * The file, inline
     * @type AttachFundingApplicationFileRequest
     * @memberof FundingApiattachFundingApplicationFile
     */
    data: AttachFundingApplicationFileRequest
}

export interface FundingApiCreateFundingApplicationRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApicreateFundingApplication
     */
    orgId: string
    /**
     * The funding application to create or resubmit
     * @type OrmFundingApplication
     * @memberof FundingApicreateFundingApplication
     */
    data: OrmFundingApplication
}

export interface FundingApiCreateFundingApplicationDraftRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApicreateFundingApplicationDraft
     */
    orgId: string
    /**
     * The funding application to save as a draft
     * @type OrmFundingApplication
     * @memberof FundingApicreateFundingApplicationDraft
     */
    data: OrmFundingApplication
}

export interface FundingApiGetFundingApplicationRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApigetFundingApplication
     */
    orgId: string
    /**
     * Funding Application ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApigetFundingApplication
     */
    fundingApplicationId: string
}

export interface FundingApiListFundingApplicationsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApilistFundingApplications
     */
    orgId: string
    /**
     * Page size (default 10, max 100)
     * Defaults to: undefined
     * @type number
     * @memberof FundingApilistFundingApplications
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof FundingApilistFundingApplications
     */
    pageNumber?: number
    /**
     * Query style: \&#39;json\&#39; or \&#39;lisp\&#39; (default \&#39;lisp\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof FundingApilistFundingApplications
     */
    qs?: string
    /**
     * Filter expression in the format specified by qs param
     * Defaults to: undefined
     * @type string
     * @memberof FundingApilistFundingApplications
     */
    q?: string
    /**
     * Sort style: \&#39;json\&#39; or \&#39;simple\&#39; (default \&#39;simple\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof FundingApilistFundingApplications
     */
    ss?: string
    /**
     * Sort expression in the format specified by ss param
     * Defaults to: undefined
     * @type string
     * @memberof FundingApilistFundingApplications
     */
    s?: string
}

export interface FundingApiListFundingBenefitsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApilistFundingBenefits
     */
    orgId: string
    /**
     * Filter by funding program (e.g. MAP, POC, MPOPP:Grow) or by family (MPOPP, PIF), case-insensitive
     * Defaults to: undefined
     * @type string
     * @memberof FundingApilistFundingBenefits
     */
    program?: string
}

export interface FundingApiPreviewFundingApplicationFieldMappingRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApipreviewFundingApplicationFieldMapping
     */
    orgId: string
    /**
     * RequestBody
     * @type StructsFundingApplicationFieldMappingPreviewRequest
     * @memberof FundingApipreviewFundingApplicationFieldMapping
     */
    data: StructsFundingApplicationFieldMappingPreviewRequest
}

export interface FundingApiSubmitFundingApplicationRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApisubmitFundingApplication
     */
    orgId: string
    /**
     * Funding Application ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApisubmitFundingApplication
     */
    fundingApplicationId: string
}

export interface FundingApiValidateFundingApplicationPayloadRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof FundingApivalidateFundingApplicationPayload
     */
    orgId: string
    /**
     * RequestBody
     * @type StructsValidateFundingApplicationRequest
     * @memberof FundingApivalidateFundingApplicationPayload
     */
    data: StructsValidateFundingApplicationRequest
}

export class ObjectFundingApi {
    private api: ObservableFundingApi

    public constructor(configuration: Configuration, requestFactory?: FundingApiRequestFactory, responseProcessor?: FundingApiResponseProcessor) {
        this.api = new ObservableFundingApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Attach a supporting file to an unsent draft saved by CreateFundingApplicationDraft, sending the file inline: its text in contentText (a CSV) or its bytes base64-encoded in contentBase64 (any other file), never both. Suger stores it as the console\'s upload does and adds it to the draft\'s FileDetails; SubmitFundingApplication then sends it to AWS with the request. A POC request needs its AWS pricing calculator: attach the calculator\'s CSV or PDF export as documentType \"Proof of Cost\", or instead put the calculator.aws share link in BenefitApplicationDetails.AwsCalculatorUrls through CreateFundingApplicationDraft. An MDF request needs its supporting documents, e.g. documentType \"Marketing Plan\". fileName takes letters, digits, \'.\', \'_\' and \'-\' and an extension AWS accepts (csv, pdf, doc, docx, xlsx, pptx, png, jpg, jpeg, svg); a file of the same name replaces the earlier one; at most 10 MB. The answer is the draft, with each file named but never its URL, and `errors` listing what is still missing (empty when it is ready to submit). An application that is not an unsent draft answers 409, an unknown id 404, and a bad file 400 with the field `errors`.
     * attach a file to a funding application draft
     * @param param the request object
     */
    public attachFundingApplicationFileWithHttpInfo(param: FundingApiAttachFundingApplicationFileRequest, options?: ConfigurationOptions): Promise<HttpInfo<FundingApplicationDraftResponse>> {
        return this.api.attachFundingApplicationFileWithHttpInfo(param.orgId, param.fundingApplicationId, param.data,  options).toPromise();
    }

    /**
     * Attach a supporting file to an unsent draft saved by CreateFundingApplicationDraft, sending the file inline: its text in contentText (a CSV) or its bytes base64-encoded in contentBase64 (any other file), never both. Suger stores it as the console\'s upload does and adds it to the draft\'s FileDetails; SubmitFundingApplication then sends it to AWS with the request. A POC request needs its AWS pricing calculator: attach the calculator\'s CSV or PDF export as documentType \"Proof of Cost\", or instead put the calculator.aws share link in BenefitApplicationDetails.AwsCalculatorUrls through CreateFundingApplicationDraft. An MDF request needs its supporting documents, e.g. documentType \"Marketing Plan\". fileName takes letters, digits, \'.\', \'_\' and \'-\' and an extension AWS accepts (csv, pdf, doc, docx, xlsx, pptx, png, jpg, jpeg, svg); a file of the same name replaces the earlier one; at most 10 MB. The answer is the draft, with each file named but never its URL, and `errors` listing what is still missing (empty when it is ready to submit). An application that is not an unsent draft answers 409, an unknown id 404, and a bad file 400 with the field `errors`.
     * attach a file to a funding application draft
     * @param param the request object
     */
    public attachFundingApplicationFile(param: FundingApiAttachFundingApplicationFileRequest, options?: ConfigurationOptions): Promise<FundingApplicationDraftResponse> {
        return this.api.attachFundingApplicationFile(param.orgId, param.fundingApplicationId, param.data,  options).toPromise();
    }

    /**
     * Create an AWS funding application and send it to AWS Partner Central in the same call, or resubmit an existing one. This is the one-step path, for callers whose approval happens before the call; to stage a request for a person to review first, use CreateFundingApplicationDraft and then SubmitFundingApplication. The body is a funding application with `partner` AWS, the AWS benefit application in `info.awsBenefitApplication` (check it with ValidateFundingApplicationPayload first) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. Without an `id` it creates a new application. With the `id` of an existing one it resubmits it: use this when AWS asked for changes (status ACTION_REQUIRED) or the submission did not complete (status CREATE_FAILED with AWS status PENDING_SUBMISSION), sending the whole application back with the fields corrected. The response is the started submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). When the organization has the Salesforce funding approval process on, a new application whose `approvalInfo.approvalStatus` is not Approved is held as DRAFT for an approver, and Declined always holds it as DRAFT; the response is then null. Content that fails validation answers 400 with the reasons in `message`, and each field to fix, with its reason, in `info` (a list of `{field, message}`).
     * create funding application
     * @param param the request object
     */
    public createFundingApplicationWithHttpInfo(param: FundingApiCreateFundingApplicationRequest, options?: ConfigurationOptions): Promise<HttpInfo<OperationExecutionDetails>> {
        return this.api.createFundingApplicationWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create an AWS funding application and send it to AWS Partner Central in the same call, or resubmit an existing one. This is the one-step path, for callers whose approval happens before the call; to stage a request for a person to review first, use CreateFundingApplicationDraft and then SubmitFundingApplication. The body is a funding application with `partner` AWS, the AWS benefit application in `info.awsBenefitApplication` (check it with ValidateFundingApplicationPayload first) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. Without an `id` it creates a new application. With the `id` of an existing one it resubmits it: use this when AWS asked for changes (status ACTION_REQUIRED) or the submission did not complete (status CREATE_FAILED with AWS status PENDING_SUBMISSION), sending the whole application back with the fields corrected. The response is the started submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). When the organization has the Salesforce funding approval process on, a new application whose `approvalInfo.approvalStatus` is not Approved is held as DRAFT for an approver, and Declined always holds it as DRAFT; the response is then null. Content that fails validation answers 400 with the reasons in `message`, and each field to fix, with its reason, in `info` (a list of `{field, message}`).
     * create funding application
     * @param param the request object
     */
    public createFundingApplication(param: FundingApiCreateFundingApplicationRequest, options?: ConfigurationOptions): Promise<OperationExecutionDetails> {
        return this.api.createFundingApplication(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Save an AWS funding application as a draft for a person to review. The draft is not sent to AWS Partner Central: it is stored with status DRAFT and approval status Submitted, whatever approvalInfo the body carries, and SubmitFundingApplication is the call that sends it. Fields still missing or invalid do not block the save; the response lists them in `errors` (empty when the draft is ready to submit), so fill them and call this again with the draft\'s `id` to update the same draft. The body is a funding application: put the AWS benefit application in `info.awsBenefitApplication` (the `fundingApplication` object that PreviewFundingApplicationFieldMapping returns has that shape) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. `info.awsBenefitApplication.BenefitId` names the program and is required; an unknown program is rejected with 400 and nothing is saved. Updating an application that is not an unsent draft returns 409; an `id` that names no application returns 404.
     * save a funding application draft
     * @param param the request object
     */
    public createFundingApplicationDraftWithHttpInfo(param: FundingApiCreateFundingApplicationDraftRequest, options?: ConfigurationOptions): Promise<HttpInfo<FundingApplicationDraftResponse>> {
        return this.api.createFundingApplicationDraftWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Save an AWS funding application as a draft for a person to review. The draft is not sent to AWS Partner Central: it is stored with status DRAFT and approval status Submitted, whatever approvalInfo the body carries, and SubmitFundingApplication is the call that sends it. Fields still missing or invalid do not block the save; the response lists them in `errors` (empty when the draft is ready to submit), so fill them and call this again with the draft\'s `id` to update the same draft. The body is a funding application: put the AWS benefit application in `info.awsBenefitApplication` (the `fundingApplication` object that PreviewFundingApplicationFieldMapping returns has that shape) and the CRM link in `salesforceOpportunityId` or `hubspotDealId`. `info.awsBenefitApplication.BenefitId` names the program and is required; an unknown program is rejected with 400 and nothing is saved. Updating an application that is not an unsent draft returns 409; an `id` that names no application returns 404.
     * save a funding application draft
     * @param param the request object
     */
    public createFundingApplicationDraft(param: FundingApiCreateFundingApplicationDraftRequest, options?: ConfigurationOptions): Promise<FundingApplicationDraftResponse> {
        return this.api.createFundingApplicationDraft(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Get one AWS funding application by its Suger id, with the fields ListFundingApplications describes: `status`, `approvalInfo`, `externalId`, the CRM links, `errorMessages` from failed submissions, and `info.awsBenefitApplication` with the program, AWS\'s status and stage, and the program details.
     * get funding application
     * @param param the request object
     */
    public getFundingApplicationWithHttpInfo(param: FundingApiGetFundingApplicationRequest, options?: ConfigurationOptions): Promise<HttpInfo<OrmFundingApplication>> {
        return this.api.getFundingApplicationWithHttpInfo(param.orgId, param.fundingApplicationId,  options).toPromise();
    }

    /**
     * Get one AWS funding application by its Suger id, with the fields ListFundingApplications describes: `status`, `approvalInfo`, `externalId`, the CRM links, `errorMessages` from failed submissions, and `info.awsBenefitApplication` with the program, AWS\'s status and stage, and the program details.
     * get funding application
     * @param param the request object
     */
    public getFundingApplication(param: FundingApiGetFundingApplicationRequest, options?: ConfigurationOptions): Promise<OrmFundingApplication> {
        return this.api.getFundingApplication(param.orgId, param.fundingApplicationId,  options).toPromise();
    }

    /**
     * List the organization\'s AWS funding applications: requests for funding programs such as MDF, POC, MAP, MPOPP:Grow and MPOPP:Activate, whether filed from the Suger console, Salesforce or HubSpot, or saved as drafts with CreateFundingApplicationDraft. Deleted applications are excluded; results are paginated. Each application carries `status` (DRAFT, PENDING_CREATE, CREATE_FAILED, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, REJECTED or CANCELLED), `approvalInfo`, `externalId` (the AWS benefit application id, empty until it reaches AWS Partner Central), `salesforceOpportunityId`, `hubspotDealId`, and `info.awsBenefitApplication` with the program\'s `BenefitId`, AWS\'s own `Status` and `Stage`, the program details and `AssociatedResources` (the ACE opportunity it is filed for). To check whether a request already exists for an opportunity before drafting one, filter on that opportunity, e.g. `q=(ilike info.awsBenefitApplication.AssociatedResources \"O1234567\")`; `q=(= status \"DRAFT\")` lists the drafts.
     * list funding applications
     * @param param the request object
     */
    public listFundingApplicationsWithHttpInfo(param: FundingApiListFundingApplicationsRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseOrmFundingApplication>> {
        return this.api.listFundingApplicationsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.qs, param.q, param.ss, param.s,  options).toPromise();
    }

    /**
     * List the organization\'s AWS funding applications: requests for funding programs such as MDF, POC, MAP, MPOPP:Grow and MPOPP:Activate, whether filed from the Suger console, Salesforce or HubSpot, or saved as drafts with CreateFundingApplicationDraft. Deleted applications are excluded; results are paginated. Each application carries `status` (DRAFT, PENDING_CREATE, CREATE_FAILED, PENDING_ACCEPTANCE, ACTION_REQUIRED, ACTIVE, REJECTED or CANCELLED), `approvalInfo`, `externalId` (the AWS benefit application id, empty until it reaches AWS Partner Central), `salesforceOpportunityId`, `hubspotDealId`, and `info.awsBenefitApplication` with the program\'s `BenefitId`, AWS\'s own `Status` and `Stage`, the program details and `AssociatedResources` (the ACE opportunity it is filed for). To check whether a request already exists for an opportunity before drafting one, filter on that opportunity, e.g. `q=(ilike info.awsBenefitApplication.AssociatedResources \"O1234567\")`; `q=(= status \"DRAFT\")` lists the drafts.
     * list funding applications
     * @param param the request object
     */
    public listFundingApplications(param: FundingApiListFundingApplicationsRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseOrmFundingApplication> {
        return this.api.listFundingApplications(param.orgId, param.pageSize, param.pageNumber, param.qs, param.q, param.ss, param.s,  options).toPromise();
    }

    /**
     * List the AWS benefit wallets this organization holds — the funding AWS has set aside for it, and how much of each is left. One entry per wallet, with its program (MDF, POC, MAP, ISVWMP, MPOPP:Grow, MPOPP:Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF), status, currency, start and expiry, and the amounts its fulfillment type carries: a consumable allocation reports allocated, utilized and remaining, a credit allocation reports allocated and issued, and a disbursement reports what was paid out. Per-application drawdowns — cash claims and credit issued against a funding application — draw on a wallet already listed and are not returned; access-type (non-monetary) allocations are not listed either. Read the fulfillmentType field to know which amounts apply. Narrow with the program parameter, to one program or to a family: MPOPP covers both MPOPP programs and PIF both PIF programs. These are balances, not approvals: spending a benefit against a deal is a separate funding application.
     * list the organization\'s funding benefits
     * @param param the request object
     */
    public listFundingBenefitsWithHttpInfo(param: FundingApiListFundingBenefitsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<FundingBenefit>>> {
        return this.api.listFundingBenefitsWithHttpInfo(param.orgId, param.program,  options).toPromise();
    }

    /**
     * List the AWS benefit wallets this organization holds — the funding AWS has set aside for it, and how much of each is left. One entry per wallet, with its program (MDF, POC, MAP, ISVWMP, MPOPP:Grow, MPOPP:Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF), status, currency, start and expiry, and the amounts its fulfillment type carries: a consumable allocation reports allocated, utilized and remaining, a credit allocation reports allocated and issued, and a disbursement reports what was paid out. Per-application drawdowns — cash claims and credit issued against a funding application — draw on a wallet already listed and are not returned; access-type (non-monetary) allocations are not listed either. Read the fulfillmentType field to know which amounts apply. Narrow with the program parameter, to one program or to a family: MPOPP covers both MPOPP programs and PIF both PIF programs. These are balances, not approvals: spending a benefit against a deal is a separate funding application.
     * list the organization\'s funding benefits
     * @param param the request object
     */
    public listFundingBenefits(param: FundingApiListFundingBenefitsRequest, options?: ConfigurationOptions): Promise<Array<FundingBenefit>> {
        return this.api.listFundingBenefits(param.orgId, param.program,  options).toPromise();
    }

    /**
     * Prefill an AWS benefit application from one CRM opportunity, using the field mapping the organization configured in the Suger console for that program. Pass the Salesforce opportunity id or HubSpot deal id in `crmOpportunityID`, and in `contextKey` the CRM (`crmPartner`: SALESFORCE or HUBSPOT), `cloudPartner` AWS, and the `programType` (MDF, POC, MAP, Misc for ISV Workload Migration, MPOPP Grow, MPOPP Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF) and `fundingType` (CASH or CREDITS) of a configured mapping; with no mapping configured for that combination it answers 404. When the opportunity is linked to an approved AWS co-sell referral, the referral\'s ACE opportunity id is filled in too. Nothing is saved: pass `result.fundingApplication` as `info.awsBenefitApplication` to CreateFundingApplicationDraft. `result.mappingErrors` lists fields the mapping could not fill, and `result.warnings` notes such as a missing linked referral.
     * preview funding application field mapping
     * @param param the request object
     */
    public previewFundingApplicationFieldMappingWithHttpInfo(param: FundingApiPreviewFundingApplicationFieldMappingRequest, options?: ConfigurationOptions): Promise<HttpInfo<StructsFundingApplicationFieldMappingPreviewResponse>> {
        return this.api.previewFundingApplicationFieldMappingWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Prefill an AWS benefit application from one CRM opportunity, using the field mapping the organization configured in the Suger console for that program. Pass the Salesforce opportunity id or HubSpot deal id in `crmOpportunityID`, and in `contextKey` the CRM (`crmPartner`: SALESFORCE or HUBSPOT), `cloudPartner` AWS, and the `programType` (MDF, POC, MAP, Misc for ISV Workload Migration, MPOPP Grow, MPOPP Activate, PIF:SCA GenAI POC or PIF:SCA GenAI MDF) and `fundingType` (CASH or CREDITS) of a configured mapping; with no mapping configured for that combination it answers 404. When the opportunity is linked to an approved AWS co-sell referral, the referral\'s ACE opportunity id is filled in too. Nothing is saved: pass `result.fundingApplication` as `info.awsBenefitApplication` to CreateFundingApplicationDraft. `result.mappingErrors` lists fields the mapping could not fill, and `result.warnings` notes such as a missing linked referral.
     * preview funding application field mapping
     * @param param the request object
     */
    public previewFundingApplicationFieldMapping(param: FundingApiPreviewFundingApplicationFieldMappingRequest, options?: ConfigurationOptions): Promise<StructsFundingApplicationFieldMappingPreviewResponse> {
        return this.api.previewFundingApplicationFieldMapping(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Send a draft saved by CreateFundingApplicationDraft to AWS Partner Central. Call it only after a person has approved the draft: it records the approval (approval status Approved), moves the application to PENDING_CREATE and starts the submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). The draft is validated again first; while fields are missing it answers 400 with the field `errors` and the draft stays as it was. An application that is not an unsent draft, is already on AWS Partner Central, or was declined by an approver answers 409, as does a second submit of the same draft.
     * submit a funding application draft to AWS
     * @param param the request object
     */
    public submitFundingApplicationWithHttpInfo(param: FundingApiSubmitFundingApplicationRequest, options?: ConfigurationOptions): Promise<HttpInfo<OperationExecutionDetails>> {
        return this.api.submitFundingApplicationWithHttpInfo(param.orgId, param.fundingApplicationId,  options).toPromise();
    }

    /**
     * Send a draft saved by CreateFundingApplicationDraft to AWS Partner Central. Call it only after a person has approved the draft: it records the approval (approval status Approved), moves the application to PENDING_CREATE and starts the submission, whose outcome later shows in the application\'s status (PENDING_ACCEPTANCE once AWS has it, CREATE_FAILED with errorMessages if AWS refused it). The draft is validated again first; while fields are missing it answers 400 with the field `errors` and the draft stays as it was. An application that is not an unsent draft, is already on AWS Partner Central, or was declined by an approver answers 409, as does a second submit of the same draft.
     * submit a funding application draft to AWS
     * @param param the request object
     */
    public submitFundingApplication(param: FundingApiSubmitFundingApplicationRequest, options?: ConfigurationOptions): Promise<OperationExecutionDetails> {
        return this.api.submitFundingApplication(param.orgId, param.fundingApplicationId,  options).toPromise();
    }

    /**
     * Check an AWS benefit application against the rules AWS Partner Central applies on submission, without saving or sending anything. Put the benefit application (the shape of a funding application\'s `info.awsBenefitApplication`, or the `fundingApplication` object PreviewFundingApplicationFieldMapping returns) in the body\'s `fundingApplication`. The response lists each field AWS would reject, with the reason, in `errors`; an empty list means it is ready to submit.
     * validate funding application payload
     * @param param the request object
     */
    public validateFundingApplicationPayloadWithHttpInfo(param: FundingApiValidateFundingApplicationPayloadRequest, options?: ConfigurationOptions): Promise<HttpInfo<StructsValidateFundingApplicationResponse>> {
        return this.api.validateFundingApplicationPayloadWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Check an AWS benefit application against the rules AWS Partner Central applies on submission, without saving or sending anything. Put the benefit application (the shape of a funding application\'s `info.awsBenefitApplication`, or the `fundingApplication` object PreviewFundingApplicationFieldMapping returns) in the body\'s `fundingApplication`. The response lists each field AWS would reject, with the reason, in `errors`; an empty list means it is ready to submit.
     * validate funding application payload
     * @param param the request object
     */
    public validateFundingApplicationPayload(param: FundingApiValidateFundingApplicationPayloadRequest, options?: ConfigurationOptions): Promise<StructsValidateFundingApplicationResponse> {
        return this.api.validateFundingApplicationPayload(param.orgId, param.data,  options).toPromise();
    }

}

import { ObservableIntegrationApi } from "./ObservableAPI";
import { IntegrationApiRequestFactory, IntegrationApiResponseProcessor} from "../apis/IntegrationApi";

export interface IntegrationApiGetEnrichmentProgressRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof IntegrationApigetEnrichmentProgress
     */
    orgId: string
    /**
     * Partner (SALESFORCE or HUBSPOT)
     * Defaults to: undefined
     * @type string
     * @memberof IntegrationApigetEnrichmentProgress
     */
    partner: string
    /**
     * Service (CRM)
     * Defaults to: undefined
     * @type string
     * @memberof IntegrationApigetEnrichmentProgress
     */
    service: string
    /**
     * CRM record type (e.g. Opportunity, Account)
     * Defaults to: undefined
     * @type string
     * @memberof IntegrationApigetEnrichmentProgress
     */
    recordType: string
}

export interface IntegrationApiValidateEnrichmentQueryRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof IntegrationApivalidateEnrichmentQuery
     */
    orgId: string
    /**
     * Partner (SALESFORCE or HUBSPOT)
     * Defaults to: undefined
     * @type string
     * @memberof IntegrationApivalidateEnrichmentQuery
     */
    partner: string
    /**
     * Service (CRM)
     * Defaults to: undefined
     * @type string
     * @memberof IntegrationApivalidateEnrichmentQuery
     */
    service: string
    /**
     * Query validation request
     * @type HandlerValidateQueryRequest
     * @memberof IntegrationApivalidateEnrichmentQuery
     */
    request: HandlerValidateQueryRequest
}

export class ObjectIntegrationApi {
    private api: ObservableIntegrationApi

    public constructor(configuration: Configuration, requestFactory?: IntegrationApiRequestFactory, responseProcessor?: IntegrationApiResponseProcessor) {
        this.api = new ObservableIntegrationApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Returns progress details (processed / total / failed counts) for a CRM enrichment run scoped to the given record type.
     * Get CRM enrichment progress
     * @param param the request object
     */
    public getEnrichmentProgressWithHttpInfo(param: IntegrationApiGetEnrichmentProgressRequest, options?: ConfigurationOptions): Promise<HttpInfo<HandlerGetEnrichmentProgressResponse>> {
        return this.api.getEnrichmentProgressWithHttpInfo(param.orgId, param.partner, param.service, param.recordType,  options).toPromise();
    }

    /**
     * Returns progress details (processed / total / failed counts) for a CRM enrichment run scoped to the given record type.
     * Get CRM enrichment progress
     * @param param the request object
     */
    public getEnrichmentProgress(param: IntegrationApiGetEnrichmentProgressRequest, options?: ConfigurationOptions): Promise<HandlerGetEnrichmentProgressResponse> {
        return this.api.getEnrichmentProgress(param.orgId, param.partner, param.service, param.recordType,  options).toPromise();
    }

    /**
     * Validates a SOQL (Salesforce) or Search API (HubSpot) query by executing it and returning the matched record count.
     * Validate CRM enrichment query
     * @param param the request object
     */
    public validateEnrichmentQueryWithHttpInfo(param: IntegrationApiValidateEnrichmentQueryRequest, options?: ConfigurationOptions): Promise<HttpInfo<HandlerValidateQueryResponse>> {
        return this.api.validateEnrichmentQueryWithHttpInfo(param.orgId, param.partner, param.service, param.request,  options).toPromise();
    }

    /**
     * Validates a SOQL (Salesforce) or Search API (HubSpot) query by executing it and returning the matched record count.
     * Validate CRM enrichment query
     * @param param the request object
     */
    public validateEnrichmentQuery(param: IntegrationApiValidateEnrichmentQueryRequest, options?: ConfigurationOptions): Promise<HandlerValidateQueryResponse> {
        return this.api.validateEnrichmentQuery(param.orgId, param.partner, param.service, param.request,  options).toPromise();
    }

}

import { ObservableMeteringApi } from "./ObservableAPI";
import { MeteringApiRequestFactory, MeteringApiResponseProcessor} from "../apis/MeteringApi";

export interface MeteringApiAggregateUsageRecordGroupsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiaggregateUsageRecordGroups
     */
    orgId: string
    /**
     * Cloud Partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;ALIBABA&#39; | &#39;STRIPE&#39; | &#39;AWS_CHINA&#39; | &#39;ORACLE&#39;
     * @memberof MeteringApiaggregateUsageRecordGroups
     */
    partner: 'AWS' | 'AZURE' | 'GCP' | 'ALIBABA' | 'STRIPE' | 'AWS_CHINA' | 'ORACLE'
    /**
     * Granularity
     * Defaults to: undefined
     * @type &#39;day&#39; | &#39;month&#39;
     * @memberof MeteringApiaggregateUsageRecordGroups
     */
    granularity: 'day' | 'month'
    /**
     * Start date (UTC) in YYYY-MM-DD format
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiaggregateUsageRecordGroups
     */
    startDate: string
    /**
     * End date (UTC) in YYYY-MM-DD format
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiaggregateUsageRecordGroups
     */
    endDate: string
}

export interface MeteringApiAggregateUsageRecordReportsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiaggregateUsageRecordReports
     */
    orgId: string
    /**
     * Cloud Partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;ALIBABA&#39; | &#39;STRIPE&#39; | &#39;AWS_CHINA&#39; | &#39;ORACLE&#39;
     * @memberof MeteringApiaggregateUsageRecordReports
     */
    partner: 'AWS' | 'AZURE' | 'GCP' | 'ALIBABA' | 'STRIPE' | 'AWS_CHINA' | 'ORACLE'
    /**
     * Granularity
     * Defaults to: undefined
     * @type &#39;day&#39; | &#39;month&#39;
     * @memberof MeteringApiaggregateUsageRecordReports
     */
    granularity: 'day' | 'month'
    /**
     * Start date (UTC) in YYYY-MM-DD format
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiaggregateUsageRecordReports
     */
    startDate: string
    /**
     * End date (UTC) in YYYY-MM-DD format
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiaggregateUsageRecordReports
     */
    endDate: string
}

export interface MeteringApiBatchReportUsageRecordGroupsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApibatchReportUsageRecordGroups
     */
    orgId: string
    /**
     * Array of new usage record groups to report
     * @type Array&lt;NewUsageRecordGroup&gt;
     * @memberof MeteringApibatchReportUsageRecordGroups
     */
    usageRecordGroups: Array<NewUsageRecordGroup>
}

export interface MeteringApiBatchValidateUsageRecordGroupsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApibatchValidateUsageRecordGroups
     */
    orgId: string
    /**
     * Array of usage record groups to be validated
     * @type Array&lt;NewUsageRecordGroup&gt;
     * @memberof MeteringApibatchValidateUsageRecordGroups
     */
    data: Array<NewUsageRecordGroup>
}

export interface MeteringApiCreateBillableMetricRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApicreateBillableMetric
     */
    orgId: string
    /**
     * RequestBody
     * @type BillableMetric
     * @memberof MeteringApicreateBillableMetric
     */
    data: BillableMetric
}

export interface MeteringApiDeleteUsageRecordGroupRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApideleteUsageRecordGroup
     */
    orgId: string
    /**
     * UsageRecordGroup ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApideleteUsageRecordGroup
     */
    usageRecordGroupId: string
    /**
     * UsageRecordGroup\&#39;s creation date (UTC) in YYYY-MM-DD format
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApideleteUsageRecordGroup
     */
    creationDate?: string
}

export interface MeteringApiGetBillableMetricRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApigetBillableMetric
     */
    orgId: string
    /**
     * Billable Metric ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApigetBillableMetric
     */
    billableMetricId: string
}

export interface MeteringApiGetUsageMeteringConfigInfoRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApigetUsageMeteringConfigInfo
     */
    orgId: string
}

export interface MeteringApiListBillableMetricsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistBillableMetrics
     */
    orgId: string
    /**
     * Status of the billable metric
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistBillableMetrics
     */
    status?: string
}

export interface MeteringApiListUsageRecordGroupsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordGroups
     */
    orgId: string
    /**
     * Cloud Partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;ORACLE&#39;
     * @memberof MeteringApilistUsageRecordGroups
     */
    partner?: 'AWS' | 'AZURE' | 'GCP' | 'ORACLE'
    /**
     * filter by buyer ID, default no filter by buyerId if not provided
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordGroups
     */
    buyerId?: string
    /**
     * filter by entitlement ID, default no filter by entitlementId if not provided
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordGroups
     */
    entitlementId?: string
    /**
     * The status of the usage record group, default no filter by status if not provided
     * Defaults to: undefined
     * @type &#39;CREATED&#39; | &#39;DELETED&#39; | &#39;INVALID&#39; | &#39;REPORTED&#39; | &#39;REPORT_PENDING&#39; | &#39;REPORT_FAILED&#39; | &#39;SUBMITTED&#39; | &#39;REJECTED&#39;
     * @memberof MeteringApilistUsageRecordGroups
     */
    status?: 'CREATED' | 'DELETED' | 'INVALID' | 'REPORTED' | 'REPORT_PENDING' | 'REPORT_FAILED' | 'SUBMITTED' | 'REJECTED'
    /**
     * The source of the usage record group, default no filter by source if not provided
     * Defaults to: undefined
     * @type &#39;&#39; | &#39;API&#39; | &#39;CHARGEBEE&#39; | &#39;INTERNAL&#39; | &#39;LAGO&#39; | &#39;METRONOME&#39; | &#39;ORB&#39; | &#39;STRIPE&#39;
     * @memberof MeteringApilistUsageRecordGroups
     */
    source?: '' | 'API' | 'CHARGEBEE' | 'INTERNAL' | 'LAGO' | 'METRONOME' | 'ORB' | 'STRIPE'
    /**
     * comma-separated search terms, at most 20; case-insensitive substring match on the usage record group ID or its external invoice ID (Metronome, Orb, Stripe, Chargebee, ERP) or Lago subscription ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordGroups
     */
    ids?: string
    /**
     * metaInfo filter
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordGroups
     */
    metaInfo?: string
    /**
     * start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordGroups
     */
    startDate?: string
    /**
     * end date (UTC) in YYYY-MM-DD format, default is today
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordGroups
     */
    endDate?: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof MeteringApilistUsageRecordGroups
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof MeteringApilistUsageRecordGroups
     */
    offset?: number
}

export interface MeteringApiListUsageRecordReportsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordReports
     */
    orgId: string
    /**
     * Cloud Partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;ORACLE&#39;
     * @memberof MeteringApilistUsageRecordReports
     */
    partner?: 'AWS' | 'AZURE' | 'GCP' | 'ORACLE'
    /**
     * buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordReports
     */
    buyerId?: string
    /**
     * entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordReports
     */
    entitlementId?: string
    /**
     * start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordReports
     */
    startDate?: string
    /**
     * end date (UTC) in YYYY-MM-DD format, default is today
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApilistUsageRecordReports
     */
    endDate?: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof MeteringApilistUsageRecordReports
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof MeteringApilistUsageRecordReports
     */
    offset?: number
}

export interface MeteringApiReportUsageRecordGroupRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApireportUsageRecordGroup
     */
    orgId: string
    /**
     * Entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApireportUsageRecordGroup
     */
    entitlementId: string
    /**
     * RequestBody
     * @type CreateUsageRecordGroupParams
     * @memberof MeteringApireportUsageRecordGroup
     */
    data: CreateUsageRecordGroupParams
}

export interface MeteringApiRetryUsageRecordGroupRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiretryUsageRecordGroup
     */
    orgId: string
    /**
     * UsageRecordGroup ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiretryUsageRecordGroup
     */
    usageRecordGroupId: string
    /**
     * UsageRecordGroup\&#39;s creation date (UTC) in YYYY-MM-DD format
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiretryUsageRecordGroup
     */
    creationDate?: string
}

export interface MeteringApiUpdateBillableMetricRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiupdateBillableMetric
     */
    orgId: string
    /**
     * Billable Metric ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiupdateBillableMetric
     */
    billableMetricId: string
    /**
     * RequestBody
     * @type UpdateBillableMetricParams
     * @memberof MeteringApiupdateBillableMetric
     */
    data: UpdateBillableMetricParams
}

export interface MeteringApiUpdateUsageMeteringConfigInfoRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof MeteringApiupdateUsageMeteringConfigInfo
     */
    orgId: string
    /**
     * The usage metering config info to be updated
     * @type UsageMeteringConfigInfo
     * @memberof MeteringApiupdateUsageMeteringConfigInfo
     */
    data: UsageMeteringConfigInfo
}

export class ObjectMeteringApi {
    private api: ObservableMeteringApi

    public constructor(configuration: Configuration, requestFactory?: MeteringApiRequestFactory, responseProcessor?: MeteringApiResponseProcessor) {
        this.api = new ObservableMeteringApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Aggregate usageRecordGroups by date and dimension key.
     * aggregate usageRecordGroups
     * @param param the request object
     */
    public aggregateUsageRecordGroupsWithHttpInfo(param: MeteringApiAggregateUsageRecordGroupsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<UsageRecordAggregated>>> {
        return this.api.aggregateUsageRecordGroupsWithHttpInfo(param.orgId, param.partner, param.granularity, param.startDate, param.endDate,  options).toPromise();
    }

    /**
     * Aggregate usageRecordGroups by date and dimension key.
     * aggregate usageRecordGroups
     * @param param the request object
     */
    public aggregateUsageRecordGroups(param: MeteringApiAggregateUsageRecordGroupsRequest, options?: ConfigurationOptions): Promise<Array<UsageRecordAggregated>> {
        return this.api.aggregateUsageRecordGroups(param.orgId, param.partner, param.granularity, param.startDate, param.endDate,  options).toPromise();
    }

    /**
     * Aggregate usageRecordReports by date and dimension key.
     * aggregate usageRecordReports
     * @param param the request object
     */
    public aggregateUsageRecordReportsWithHttpInfo(param: MeteringApiAggregateUsageRecordReportsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<UsageRecordAggregated>>> {
        return this.api.aggregateUsageRecordReportsWithHttpInfo(param.orgId, param.partner, param.granularity, param.startDate, param.endDate,  options).toPromise();
    }

    /**
     * Aggregate usageRecordReports by date and dimension key.
     * aggregate usageRecordReports
     * @param param the request object
     */
    public aggregateUsageRecordReports(param: MeteringApiAggregateUsageRecordReportsRequest, options?: ConfigurationOptions): Promise<Array<UsageRecordAggregated>> {
        return this.api.aggregateUsageRecordReports(param.orgId, param.partner, param.granularity, param.startDate, param.endDate,  options).toPromise();
    }

    /**
     * Batch report new usage record groups.
     * batch report usageRecordGroups
     * @param param the request object
     */
    public batchReportUsageRecordGroupsWithHttpInfo(param: MeteringApiBatchReportUsageRecordGroupsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<MeteringUsageRecordGroup>>> {
        return this.api.batchReportUsageRecordGroupsWithHttpInfo(param.orgId, param.usageRecordGroups,  options).toPromise();
    }

    /**
     * Batch report new usage record groups.
     * batch report usageRecordGroups
     * @param param the request object
     */
    public batchReportUsageRecordGroups(param: MeteringApiBatchReportUsageRecordGroupsRequest, options?: ConfigurationOptions): Promise<Array<MeteringUsageRecordGroup>> {
        return this.api.batchReportUsageRecordGroups(param.orgId, param.usageRecordGroups,  options).toPromise();
    }

    /**
     * Provide a batch of usage record groups and validate each individual usage record group one by one.
     * batch validate usageRecordGroups
     * @param param the request object
     */
    public batchValidateUsageRecordGroupsWithHttpInfo(param: MeteringApiBatchValidateUsageRecordGroupsRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.batchValidateUsageRecordGroupsWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Provide a batch of usage record groups and validate each individual usage record group one by one.
     * batch validate usageRecordGroups
     * @param param the request object
     */
    public batchValidateUsageRecordGroups(param: MeteringApiBatchValidateUsageRecordGroupsRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.batchValidateUsageRecordGroups(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a new billable metric for the given organization.
     * create billable metric
     * @param param the request object
     */
    public createBillableMetricWithHttpInfo(param: MeteringApiCreateBillableMetricRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillableMetric>> {
        return this.api.createBillableMetricWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a new billable metric for the given organization.
     * create billable metric
     * @param param the request object
     */
    public createBillableMetric(param: MeteringApiCreateBillableMetricRequest, options?: ConfigurationOptions): Promise<BillableMetric> {
        return this.api.createBillableMetric(param.orgId, param.data,  options).toPromise();
    }

    /**
     * delete the UsageRecordGroup for the given organization and usageRecordGroup ID. Only usageRecordGroup with status \"CREATED\" or \"INVALID\" can be deleted.
     * delete usageRecordGroup
     * @param param the request object
     */
    public deleteUsageRecordGroupWithHttpInfo(param: MeteringApiDeleteUsageRecordGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<MeteringUsageRecordGroup>> {
        return this.api.deleteUsageRecordGroupWithHttpInfo(param.orgId, param.usageRecordGroupId, param.creationDate,  options).toPromise();
    }

    /**
     * delete the UsageRecordGroup for the given organization and usageRecordGroup ID. Only usageRecordGroup with status \"CREATED\" or \"INVALID\" can be deleted.
     * delete usageRecordGroup
     * @param param the request object
     */
    public deleteUsageRecordGroup(param: MeteringApiDeleteUsageRecordGroupRequest, options?: ConfigurationOptions): Promise<MeteringUsageRecordGroup> {
        return this.api.deleteUsageRecordGroup(param.orgId, param.usageRecordGroupId, param.creationDate,  options).toPromise();
    }

    /**
     * Get the billable metric for the given organization and billable metric ID.
     * get billable metric
     * @param param the request object
     */
    public getBillableMetricWithHttpInfo(param: MeteringApiGetBillableMetricRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillableMetric>> {
        return this.api.getBillableMetricWithHttpInfo(param.orgId, param.billableMetricId,  options).toPromise();
    }

    /**
     * Get the billable metric for the given organization and billable metric ID.
     * get billable metric
     * @param param the request object
     */
    public getBillableMetric(param: MeteringApiGetBillableMetricRequest, options?: ConfigurationOptions): Promise<BillableMetric> {
        return this.api.getBillableMetric(param.orgId, param.billableMetricId,  options).toPromise();
    }

    /**
     * Get the usage metering config info of the given organization.
     * get usage metering config info
     * @param param the request object
     */
    public getUsageMeteringConfigInfoWithHttpInfo(param: MeteringApiGetUsageMeteringConfigInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<UsageMeteringConfigInfo>> {
        return this.api.getUsageMeteringConfigInfoWithHttpInfo(param.orgId,  options).toPromise();
    }

    /**
     * Get the usage metering config info of the given organization.
     * get usage metering config info
     * @param param the request object
     */
    public getUsageMeteringConfigInfo(param: MeteringApiGetUsageMeteringConfigInfoRequest, options?: ConfigurationOptions): Promise<UsageMeteringConfigInfo> {
        return this.api.getUsageMeteringConfigInfo(param.orgId,  options).toPromise();
    }

    /**
     * list billable metrics for the given organization.
     * list billable metrics
     * @param param the request object
     */
    public listBillableMetricsWithHttpInfo(param: MeteringApiListBillableMetricsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<BillableMetric>>> {
        return this.api.listBillableMetricsWithHttpInfo(param.orgId, param.status,  options).toPromise();
    }

    /**
     * list billable metrics for the given organization.
     * list billable metrics
     * @param param the request object
     */
    public listBillableMetrics(param: MeteringApiListBillableMetricsRequest, options?: ConfigurationOptions): Promise<Array<BillableMetric>> {
        return this.api.listBillableMetrics(param.orgId, param.status,  options).toPromise();
    }

    /**
     * List UsageRecordGroups by the given organization, partner, product, entitlement or buyer. Only provide one or none of the optional query parameters: partner, productId, entitlementId & buyerId .
     * list usageRecordGroups
     * @param param the request object
     */
    public listUsageRecordGroupsWithHttpInfo(param: MeteringApiListUsageRecordGroupsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListUsageRecordGroupsResponse>> {
        return this.api.listUsageRecordGroupsWithHttpInfo(param.orgId, param.partner, param.buyerId, param.entitlementId, param.status, param.source, param.ids, param.metaInfo, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List UsageRecordGroups by the given organization, partner, product, entitlement or buyer. Only provide one or none of the optional query parameters: partner, productId, entitlementId & buyerId .
     * list usageRecordGroups
     * @param param the request object
     */
    public listUsageRecordGroups(param: MeteringApiListUsageRecordGroupsRequest, options?: ConfigurationOptions): Promise<ListUsageRecordGroupsResponse> {
        return this.api.listUsageRecordGroups(param.orgId, param.partner, param.buyerId, param.entitlementId, param.status, param.source, param.ids, param.metaInfo, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List usageRecordReports under the given organization, partner, entitlement or buyer, within the given time range and pagination.
     * list usageRecordReports
     * @param param the request object
     */
    public listUsageRecordReportsWithHttpInfo(param: MeteringApiListUsageRecordReportsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListUsageRecordReportsResponse>> {
        return this.api.listUsageRecordReportsWithHttpInfo(param.orgId, param.partner, param.buyerId, param.entitlementId, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List usageRecordReports under the given organization, partner, entitlement or buyer, within the given time range and pagination.
     * list usageRecordReports
     * @param param the request object
     */
    public listUsageRecordReports(param: MeteringApiListUsageRecordReportsRequest, options?: ConfigurationOptions): Promise<ListUsageRecordReportsResponse> {
        return this.api.listUsageRecordReports(param.orgId, param.partner, param.buyerId, param.entitlementId, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Provide the ID in the request body CreateUsageRecordGroupParams so the report can be deduplicated. A report whose ID was already reported for the same entitlement in the last 15 days returns error code 409.
     * report usageRecordGroup
     * @param param the request object
     */
    public reportUsageRecordGroupWithHttpInfo(param: MeteringApiReportUsageRecordGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<MeteringUsageRecordGroup>> {
        return this.api.reportUsageRecordGroupWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Provide the ID in the request body CreateUsageRecordGroupParams so the report can be deduplicated. A report whose ID was already reported for the same entitlement in the last 15 days returns error code 409.
     * report usageRecordGroup
     * @param param the request object
     */
    public reportUsageRecordGroup(param: MeteringApiReportUsageRecordGroupRequest, options?: ConfigurationOptions): Promise<MeteringUsageRecordGroup> {
        return this.api.reportUsageRecordGroup(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Retry the given UsageRecordGroup by setting from status \"REPORT_FAILED\" to \"CREATED\", and it will be ready for the next hourly report. Only usageRecordGroup with status \"REPORT_FAILED\" that the next hourly report can still pick up (created in the last 13 days 22 hours, or 4 hours for Snowflake) can be retried. For an older one, report the usage again with a new usageRecordGroup ID.
     * retry usageRecordGroup
     * @param param the request object
     */
    public retryUsageRecordGroupWithHttpInfo(param: MeteringApiRetryUsageRecordGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<MeteringUsageRecordGroup>> {
        return this.api.retryUsageRecordGroupWithHttpInfo(param.orgId, param.usageRecordGroupId, param.creationDate,  options).toPromise();
    }

    /**
     * Retry the given UsageRecordGroup by setting from status \"REPORT_FAILED\" to \"CREATED\", and it will be ready for the next hourly report. Only usageRecordGroup with status \"REPORT_FAILED\" that the next hourly report can still pick up (created in the last 13 days 22 hours, or 4 hours for Snowflake) can be retried. For an older one, report the usage again with a new usageRecordGroup ID.
     * retry usageRecordGroup
     * @param param the request object
     */
    public retryUsageRecordGroup(param: MeteringApiRetryUsageRecordGroupRequest, options?: ConfigurationOptions): Promise<MeteringUsageRecordGroup> {
        return this.api.retryUsageRecordGroup(param.orgId, param.usageRecordGroupId, param.creationDate,  options).toPromise();
    }

    /**
     * Update the name, description and status of the billable metric for the given organization.
     * update billable metric
     * @param param the request object
     */
    public updateBillableMetricWithHttpInfo(param: MeteringApiUpdateBillableMetricRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillableMetric>> {
        return this.api.updateBillableMetricWithHttpInfo(param.orgId, param.billableMetricId, param.data,  options).toPromise();
    }

    /**
     * Update the name, description and status of the billable metric for the given organization.
     * update billable metric
     * @param param the request object
     */
    public updateBillableMetric(param: MeteringApiUpdateBillableMetricRequest, options?: ConfigurationOptions): Promise<BillableMetric> {
        return this.api.updateBillableMetric(param.orgId, param.billableMetricId, param.data,  options).toPromise();
    }

    /**
     * Update the usage metering config info of the given organization.
     * update usage metering config info
     * @param param the request object
     */
    public updateUsageMeteringConfigInfoWithHttpInfo(param: MeteringApiUpdateUsageMeteringConfigInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<UsageMeteringConfigInfo>> {
        return this.api.updateUsageMeteringConfigInfoWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Update the usage metering config info of the given organization.
     * update usage metering config info
     * @param param the request object
     */
    public updateUsageMeteringConfigInfo(param: MeteringApiUpdateUsageMeteringConfigInfoRequest, options?: ConfigurationOptions): Promise<UsageMeteringConfigInfo> {
        return this.api.updateUsageMeteringConfigInfo(param.orgId, param.data,  options).toPromise();
    }

}

import { ObservableNotificationApi } from "./ObservableAPI";
import { NotificationApiRequestFactory, NotificationApiResponseProcessor} from "../apis/NotificationApi";

export interface NotificationApiGetNotificationConfigInfoRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApigetNotificationConfigInfo
     */
    orgId: string
}

export interface NotificationApiGetNotificationMessageRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApigetNotificationMessage
     */
    orgId: string
    /**
     * Notification Message ID
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApigetNotificationMessage
     */
    notificationMessageId: string
}

export interface NotificationApiListNotificationEventsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEvents
     */
    orgId: string
    /**
     * start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEvents
     */
    startDate?: string
    /**
     * end date (UTC) in YYYY-MM-DD format, default is today
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEvents
     */
    endDate?: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof NotificationApilistNotificationEvents
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof NotificationApilistNotificationEvents
     */
    offset?: number
    /**
     * Filter by priorities, separated by comma. Valid values are: LOW, MEDIUM, HIGH, CRITICAL. Omitted or empty means HIGH and CRITICAL only, so LOW events are returned only when LOW is listed explicitly.
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEvents
     */
    priorities?: string
    /**
     * Filter by entity type, case-insensitive, such as OFFER, ENTITLEMENT, PRODUCT or INTEGRATION. Applies to the total count as well as the page. Omitted or empty means every entity type.
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEvents
     */
    entityType?: string
    /**
     * Filter by event action, case-insensitive, such as ACCEPT, CREATE or NEW_CLIENT_SIGNUP. Applies to the total count as well as the page. Omitted or empty means every action.
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEvents
     */
    action?: string
    /**
     * Filter by event message containing the specified string, case-insensitive.
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEvents
     */
    message?: string
}

export interface NotificationApiListNotificationEventsByEntityRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEventsByEntity
     */
    orgId: string
    /**
     * Entity type, valid values are: PRODUCT, OFFER, ENTITLEMENT, INTEGRATION etc.
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEventsByEntity
     */
    entityType: string
    /**
     * Entity ID
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEventsByEntity
     */
    entityId: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof NotificationApilistNotificationEventsByEntity
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof NotificationApilistNotificationEventsByEntity
     */
    offset?: number
}

export interface NotificationApiListNotificationMessagesRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationMessages
     */
    orgId: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof NotificationApilistNotificationMessages
     */
    limit?: number
    /**
     * Keyword to search in subject/content
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationMessages
     */
    keyword?: string
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof NotificationApilistNotificationMessages
     */
    offset?: number
}

export interface NotificationApiUpdateNotificationConfigInfoRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApiupdateNotificationConfigInfo
     */
    orgId: string
    /**
     * Notification config info
     * @type NotificationConfigInfo
     * @memberof NotificationApiupdateNotificationConfigInfo
     */
    body: NotificationConfigInfo
}

export class ObjectNotificationApi {
    private api: ObservableNotificationApi

    public constructor(configuration: Configuration, requestFactory?: NotificationApiRequestFactory, responseProcessor?: NotificationApiResponseProcessor) {
        this.api = new ObservableNotificationApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Get the notification config info of the given organization.
     * get notification config info
     * @param param the request object
     */
    public getNotificationConfigInfoWithHttpInfo(param: NotificationApiGetNotificationConfigInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<NotificationConfigInfo>> {
        return this.api.getNotificationConfigInfoWithHttpInfo(param.orgId,  options).toPromise();
    }

    /**
     * Get the notification config info of the given organization.
     * get notification config info
     * @param param the request object
     */
    public getNotificationConfigInfo(param: NotificationApiGetNotificationConfigInfoRequest, options?: ConfigurationOptions): Promise<NotificationConfigInfo> {
        return this.api.getNotificationConfigInfo(param.orgId,  options).toPromise();
    }

    /**
     * Get the notification message of the organization & notification message ID.
     * get notification message
     * @param param the request object
     */
    public getNotificationMessageWithHttpInfo(param: NotificationApiGetNotificationMessageRequest, options?: ConfigurationOptions): Promise<HttpInfo<OrmNotificationMessage>> {
        return this.api.getNotificationMessageWithHttpInfo(param.orgId, param.notificationMessageId,  options).toPromise();
    }

    /**
     * Get the notification message of the organization & notification message ID.
     * get notification message
     * @param param the request object
     */
    public getNotificationMessage(param: NotificationApiGetNotificationMessageRequest, options?: ConfigurationOptions): Promise<OrmNotificationMessage> {
        return this.api.getNotificationMessage(param.orgId, param.notificationMessageId,  options).toPromise();
    }

    /**
     * List the notification events of the given organization with pagination and optional filters.
     * list notification events
     * @param param the request object
     */
    public listNotificationEventsWithHttpInfo(param: NotificationApiListNotificationEventsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListNotificationEventsResponse>> {
        return this.api.listNotificationEventsWithHttpInfo(param.orgId, param.startDate, param.endDate, param.limit, param.offset, param.priorities, param.entityType, param.action, param.message,  options).toPromise();
    }

    /**
     * List the notification events of the given organization with pagination and optional filters.
     * list notification events
     * @param param the request object
     */
    public listNotificationEvents(param: NotificationApiListNotificationEventsRequest, options?: ConfigurationOptions): Promise<ListNotificationEventsResponse> {
        return this.api.listNotificationEvents(param.orgId, param.startDate, param.endDate, param.limit, param.offset, param.priorities, param.entityType, param.action, param.message,  options).toPromise();
    }

    /**
     * List the notification events of the given organization and entity with pagination.
     * list notification events by entity
     * @param param the request object
     */
    public listNotificationEventsByEntityWithHttpInfo(param: NotificationApiListNotificationEventsByEntityRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListNotificationEventsResponse>> {
        return this.api.listNotificationEventsByEntityWithHttpInfo(param.orgId, param.entityType, param.entityId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List the notification events of the given organization and entity with pagination.
     * list notification events by entity
     * @param param the request object
     */
    public listNotificationEventsByEntity(param: NotificationApiListNotificationEventsByEntityRequest, options?: ConfigurationOptions): Promise<ListNotificationEventsResponse> {
        return this.api.listNotificationEventsByEntity(param.orgId, param.entityType, param.entityId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List or search the notification messages of the given organization with pagination.
     * list notification messages
     * @param param the request object
     */
    public listNotificationMessagesWithHttpInfo(param: NotificationApiListNotificationMessagesRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListNotificationMessagesResponse>> {
        return this.api.listNotificationMessagesWithHttpInfo(param.orgId, param.limit, param.keyword, param.offset,  options).toPromise();
    }

    /**
     * List or search the notification messages of the given organization with pagination.
     * list notification messages
     * @param param the request object
     */
    public listNotificationMessages(param: NotificationApiListNotificationMessagesRequest, options?: ConfigurationOptions): Promise<ListNotificationMessagesResponse> {
        return this.api.listNotificationMessages(param.orgId, param.limit, param.keyword, param.offset,  options).toPromise();
    }

    /**
     * Replace the notification config info of the given organization with the request body: fields left out of the body are cleared, so send back the whole object from GetNotificationConfigInfo with your changes. Read-only fields (the option lists and allEmailNotificationScopes) and fields that Suger manages are ignored. A key in emailNotificationScopeEventConfigs that is not a known scope, or an invalid per-scope config, returns 400; retired scopes are dropped silently.
     * update notification config info
     * @param param the request object
     */
    public updateNotificationConfigInfoWithHttpInfo(param: NotificationApiUpdateNotificationConfigInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<NotificationConfigInfo>> {
        return this.api.updateNotificationConfigInfoWithHttpInfo(param.orgId, param.body,  options).toPromise();
    }

    /**
     * Replace the notification config info of the given organization with the request body: fields left out of the body are cleared, so send back the whole object from GetNotificationConfigInfo with your changes. Read-only fields (the option lists and allEmailNotificationScopes) and fields that Suger manages are ignored. A key in emailNotificationScopeEventConfigs that is not a known scope, or an invalid per-scope config, returns 400; retired scopes are dropped silently.
     * update notification config info
     * @param param the request object
     */
    public updateNotificationConfigInfo(param: NotificationApiUpdateNotificationConfigInfoRequest, options?: ConfigurationOptions): Promise<NotificationConfigInfo> {
        return this.api.updateNotificationConfigInfo(param.orgId, param.body,  options).toPromise();
    }

}

import { ObservableOfferApi } from "./ObservableAPI";
import { OfferApiRequestFactory, OfferApiResponseProcessor} from "../apis/OfferApi";

export interface OfferApiCancelOfferRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApicancelOffer
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApicancelOffer
     */
    offerId: string
}

export interface OfferApiCreateOfferRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApicreateOffer
     */
    orgId: string
    /**
     * Offer to create
     * @type WorkloadOffer
     * @memberof OfferApicreateOffer
     */
    data: WorkloadOffer
    /**
     * Response format: \&#39;id\&#39; or \&#39;full\&#39; (default: full). \&#39;id\&#39; returns an object holding only the created offer\&#39;s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product.
     * Defaults to: undefined
     * @type &#39;id&#39; | &#39;full&#39;
     * @memberof OfferApicreateOffer
     */
    view?: 'id' | 'full'
}

export interface OfferApiCreateOrUpdateDraftOfferRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApicreateOrUpdateDraftOffer
     */
    orgId: string
    /**
     * the draft offer to create
     * @type WorkloadOffer
     * @memberof OfferApicreateOrUpdateDraftOffer
     */
    data: WorkloadOffer
    /**
     * How to merge offer.ContactIds with the existing offer\&#39;s contacts. REPLACE (default): the submitted list is the source of truth — contacts not in the body are dropped. UNION: merge the submitted contacts with what is already on the offer. Use UNION for partial updates that should not clobber contacts the user added separately.
     * Defaults to: undefined
     * @type &#39;REPLACE&#39; | &#39;UNION&#39;
     * @memberof OfferApicreateOrUpdateDraftOffer
     */
    contacts?: 'REPLACE' | 'UNION'
    /**
     * Response format: \&#39;id\&#39; or \&#39;full\&#39; (default: full). \&#39;id\&#39; returns an object holding only the saved draft offer\&#39;s id field, for callers that read nothing else; a full response repeats the whole stored offer, which can be several MB for an offer on an aggregator-shaped product.
     * Defaults to: undefined
     * @type &#39;id&#39; | &#39;full&#39;
     * @memberof OfferApicreateOrUpdateDraftOffer
     */
    view?: 'id' | 'full'
}

export interface OfferApiDeleteOfferRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApideleteOffer
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApideleteOffer
     */
    offerId: string
}

export interface OfferApiExtendPrivateOfferExpiryDateRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiextendPrivateOfferExpiryDate
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiextendPrivateOfferExpiryDate
     */
    offerId: string
    /**
     * new expiry date in YYYY-MM-DD format
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiextendPrivateOfferExpiryDate
     */
    newExpiryDate: string
}

export interface OfferApiGetOfferRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOffer
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOffer
     */
    offerId: string
}

export interface OfferApiGetOfferByExternalIdRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferByExternalId
     */
    orgId: string
    /**
     * Offer External ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferByExternalId
     */
    offerExternalId: string
}

export interface OfferApiGetOfferEulaRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferEula
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferEula
     */
    offerId: string
    /**
     * response format in JSON or string
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferEula
     */
    format?: string
}

export interface OfferApiGetOfferPdfRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferPdf
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferPdf
     */
    offerId: string
    /**
     * response format in JSON or string
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferPdf
     */
    format?: string
}

export interface OfferApiGetOfferResellerEulaRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferResellerEula
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferResellerEula
     */
    offerId: string
    /**
     * response format in JSON or string
     * Defaults to: undefined
     * @type string
     * @memberof OfferApigetOfferResellerEula
     */
    format?: string
}

export interface OfferApiListOffersRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    orgId: string
    /**
     * filter by offer status
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    status?: string
    /**
     * filter by partner
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    partner?: string
    /**
     * filter by offerType
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    offerType?: string
    /**
     * filter by productId
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    productId?: string
    /**
     * filter by buyerId
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    buyerId?: string
    /**
     * filter by hubspot Deal ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    hubspotDealId?: string
    /**
     * filter by salesforce Opportunity ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    salesforceOpportunityId?: string
    /**
     * filter by Microsoft Dynamics 365 Opportunity ID (lowercased GUID, no braces)
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    dynamics365OpportunityId?: string
    /**
     * filter by contactId
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    contactId?: string
    /**
     * filter by channelType (DIRECT, RESALE)
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    channelType?: string
    /**
     * filter by pricingType (CONTRACT, CUD, FIXED_FEE, etc.)
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    pricingType?: string
    /**
     * filter by productType (AMI, SAAS, CONTAINER, etc.)
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    productType?: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof OfferApilistOffers
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof OfferApilistOffers
     */
    offset?: number
}

export interface OfferApiQueryOffersRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiqueryOffers
     */
    orgId: string
    /**
     * Number of items per page (default 10, max 1000)
     * Defaults to: undefined
     * @type number
     * @memberof OfferApiqueryOffers
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof OfferApiqueryOffers
     */
    pageNumber?: number
    /**
     * Comma-separated fields to return (e.g., \&#39;id,name,status\&#39;). Dot notation supported for JSONB paths (e.g., \&#39;info.awsResaleAuthorizationId\&#39;).
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiqueryOffers
     */
    fields?: string
    /**
     * LISP-style filter expression (e.g., \&#39;(&#x3D; status \\
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiqueryOffers
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiqueryOffers
     */
    s?: string
    /**
     * Free-text substring search (case-insensitive, max 256 chars) over name, buyer name, product name, external_id, product_id, buyer_id, partner, service, offer_type, status, sub_status, currency, commit amount, expiry date, CRM opportunity/deal IDs, billing accounts, and AWS/Azure/GCP account IDs. Comma-separated terms are AND-combined (max 8 terms; more returns 400). Combines with q filters and s sort.
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiqueryOffers
     */
    search?: string
}

export interface OfferApiSendOfferNotificationsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApisendOfferNotifications
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApisendOfferNotifications
     */
    offerId: string
    /**
     * List of Contact IDs, if emoty or nil, send notifications to all contacts of the offer
     * @type Array&lt;string&gt;
     * @memberof OfferApisendOfferNotifications
     */
    contactIDs?: Array<string>
}

export interface OfferApiSyncOfferRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApisyncOffer
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApisyncOffer
     */
    offerId: string
}

export interface OfferApiUpdateOfferMetaInfoRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiupdateOfferMetaInfo
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiupdateOfferMetaInfo
     */
    offerId: string
    /**
     * Offer meta info to update
     * @type WorkloadMetaInfo
     * @memberof OfferApiupdateOfferMetaInfo
     */
    data: WorkloadMetaInfo
}

export interface OfferApiUpdateOfferPriceRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiupdateOfferPrice
     */
    orgId: string
    /**
     * Offer ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferApiupdateOfferPrice
     */
    offerId: string
    /**
     * the unified pricing changes
     * @type UpdateProductPriceRequest
     * @memberof OfferApiupdateOfferPrice
     */
    data: UpdateProductPriceRequest
}

export class ObjectOfferApi {
    private api: ObservableOfferApi

    public constructor(configuration: Configuration, requestFactory?: OfferApiRequestFactory, responseProcessor?: OfferApiResponseProcessor) {
        this.api = new ObservableOfferApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"PENDING_CANCEL\", \"ACTIVE\" or \"USED\" is allowed to cancel.
     * cancel offer
     * @param param the request object
     */
    public cancelOfferWithHttpInfo(param: OfferApiCancelOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadOffer>> {
        return this.api.cancelOfferWithHttpInfo(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"PENDING_CANCEL\", \"ACTIVE\" or \"USED\" is allowed to cancel.
     * cancel offer
     * @param param the request object
     */
    public cancelOffer(param: OfferApiCancelOfferRequest, options?: ConfigurationOptions): Promise<WorkloadOffer> {
        return this.api.cancelOffer(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * Create a private offer under the given organization.
     * create offer
     * @param param the request object
     */
    public createOfferWithHttpInfo(param: OfferApiCreateOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadOffer>> {
        return this.api.createOfferWithHttpInfo(param.orgId, param.data, param.view,  options).toPromise();
    }

    /**
     * Create a private offer under the given organization.
     * create offer
     * @param param the request object
     */
    public createOffer(param: OfferApiCreateOfferRequest, options?: ConfigurationOptions): Promise<WorkloadOffer> {
        return this.api.createOffer(param.orgId, param.data, param.view,  options).toPromise();
    }

    /**
     * Create a new draft offer or update the existing draft offer. When updating draft offer, the offer.ID is required.
     * create or update draft offer
     * @param param the request object
     */
    public createOrUpdateDraftOfferWithHttpInfo(param: OfferApiCreateOrUpdateDraftOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadOffer>> {
        return this.api.createOrUpdateDraftOfferWithHttpInfo(param.orgId, param.data, param.contacts, param.view,  options).toPromise();
    }

    /**
     * Create a new draft offer or update the existing draft offer. When updating draft offer, the offer.ID is required.
     * create or update draft offer
     * @param param the request object
     */
    public createOrUpdateDraftOffer(param: OfferApiCreateOrUpdateDraftOfferRequest, options?: ConfigurationOptions): Promise<WorkloadOffer> {
        return this.api.createOrUpdateDraftOffer(param.orgId, param.data, param.contacts, param.view,  options).toPromise();
    }

    /**
     * The offer is soft deleted (marked as DELETED status) in Suger service. Only the offer with status = \"DRAFT\", \"CREATE_FAILED\", \"EXPIRED\" or \"CANCELLED\" is allowed to be deleted.
     * delete offer
     * @param param the request object
     */
    public deleteOfferWithHttpInfo(param: OfferApiDeleteOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.deleteOfferWithHttpInfo(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * The offer is soft deleted (marked as DELETED status) in Suger service. Only the offer with status = \"DRAFT\", \"CREATE_FAILED\", \"EXPIRED\" or \"CANCELLED\" is allowed to be deleted.
     * delete offer
     * @param param the request object
     */
    public deleteOffer(param: OfferApiDeleteOfferRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.deleteOffer(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"EXPIRED\", \"ACCEPTED\" or \"UPDATE_FAILED\" is allowed to extend expiry date.
     * extend offer expiry date
     * @param param the request object
     */
    public extendPrivateOfferExpiryDateWithHttpInfo(param: OfferApiExtendPrivateOfferExpiryDateRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadOffer>> {
        return this.api.extendPrivateOfferExpiryDateWithHttpInfo(param.orgId, param.offerId, param.newExpiryDate,  options).toPromise();
    }

    /**
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"EXPIRED\", \"ACCEPTED\" or \"UPDATE_FAILED\" is allowed to extend expiry date.
     * extend offer expiry date
     * @param param the request object
     */
    public extendPrivateOfferExpiryDate(param: OfferApiExtendPrivateOfferExpiryDateRequest, options?: ConfigurationOptions): Promise<WorkloadOffer> {
        return this.api.extendPrivateOfferExpiryDate(param.orgId, param.offerId, param.newExpiryDate,  options).toPromise();
    }

    /**
     * Get the offer by the given offer ID.
     * get offer
     * @param param the request object
     */
    public getOfferWithHttpInfo(param: OfferApiGetOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadOffer>> {
        return this.api.getOfferWithHttpInfo(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * Get the offer by the given offer ID.
     * get offer
     * @param param the request object
     */
    public getOffer(param: OfferApiGetOfferRequest, options?: ConfigurationOptions): Promise<WorkloadOffer> {
        return this.api.getOffer(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * Get the offer by the given offer external ID.
     * get offer by external ID
     * @param param the request object
     */
    public getOfferByExternalIdWithHttpInfo(param: OfferApiGetOfferByExternalIdRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadOffer>> {
        return this.api.getOfferByExternalIdWithHttpInfo(param.orgId, param.offerExternalId,  options).toPromise();
    }

    /**
     * Get the offer by the given offer external ID.
     * get offer by external ID
     * @param param the request object
     */
    public getOfferByExternalId(param: OfferApiGetOfferByExternalIdRequest, options?: ConfigurationOptions): Promise<WorkloadOffer> {
        return this.api.getOfferByExternalId(param.orgId, param.offerExternalId,  options).toPromise();
    }

    /**
     * Get the EULA file of the given offer ID.
     * get offer EULA
     * @param param the request object
     */
    public getOfferEulaWithHttpInfo(param: OfferApiGetOfferEulaRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.getOfferEulaWithHttpInfo(param.orgId, param.offerId, param.format,  options).toPromise();
    }

    /**
     * Get the EULA file of the given offer ID.
     * get offer EULA
     * @param param the request object
     */
    public getOfferEula(param: OfferApiGetOfferEulaRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.getOfferEula(param.orgId, param.offerId, param.format,  options).toPromise();
    }

    /**
     * Render the offer\'s current terms (parties, dates, pricing, payment terms, marketplace details) as a shareable PDF and return a download link. The EULA is not included. Available for every offer type and status, so a draft or pending offer can be reviewed by someone without a marketplace account. An unchanged offer\'s PDF is reused for up to 5 minutes.
     * get offer PDF
     * @param param the request object
     */
    public getOfferPdfWithHttpInfo(param: OfferApiGetOfferPdfRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.getOfferPdfWithHttpInfo(param.orgId, param.offerId, param.format,  options).toPromise();
    }

    /**
     * Render the offer\'s current terms (parties, dates, pricing, payment terms, marketplace details) as a shareable PDF and return a download link. The EULA is not included. Available for every offer type and status, so a draft or pending offer can be reviewed by someone without a marketplace account. An unchanged offer\'s PDF is reused for up to 5 minutes.
     * get offer PDF
     * @param param the request object
     */
    public getOfferPdf(param: OfferApiGetOfferPdfRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.getOfferPdf(param.orgId, param.offerId, param.format,  options).toPromise();
    }

    /**
     * Get the Reseller EULA file of the given offer ID. Answers a JSON object {\"resellerEulaUrl\": \"...\"} when format=JSON, and a bare URL string otherwise.
     * get offer reseller EULA
     * @param param the request object
     */
    public getOfferResellerEulaWithHttpInfo(param: OfferApiGetOfferResellerEulaRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.getOfferResellerEulaWithHttpInfo(param.orgId, param.offerId, param.format,  options).toPromise();
    }

    /**
     * Get the Reseller EULA file of the given offer ID. Answers a JSON object {\"resellerEulaUrl\": \"...\"} when format=JSON, and a bare URL string otherwise.
     * get offer reseller EULA
     * @param param the request object
     */
    public getOfferResellerEula(param: OfferApiGetOfferResellerEulaRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.getOfferResellerEula(param.orgId, param.offerId, param.format,  options).toPromise();
    }

    /**
     * List offers under the given organization with pagination and optional filter. NOTE: limit defaults to 1000 — always pass one. Use QueryOffers when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.
     * list offers
     * @param param the request object
     */
    public listOffersWithHttpInfo(param: OfferApiListOffersRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<WorkloadOffer>>> {
        return this.api.listOffersWithHttpInfo(param.orgId, param.status, param.partner, param.offerType, param.productId, param.buyerId, param.hubspotDealId, param.salesforceOpportunityId, param.dynamics365OpportunityId, param.contactId, param.channelType, param.pricingType, param.productType, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List offers under the given organization with pagination and optional filter. NOTE: limit defaults to 1000 — always pass one. Use QueryOffers when you need to select fields, sort, or read fewer than a page: this endpoint returns whole records in no particular order.
     * list offers
     * @param param the request object
     */
    public listOffers(param: OfferApiListOffersRequest, options?: ConfigurationOptions): Promise<Array<WorkloadOffer>> {
        return this.api.listOffers(param.orgId, param.status, param.partner, param.offerType, param.productId, param.buyerId, param.hubspotDealId, param.salesforceOpportunityId, param.dynamics365OpportunityId, param.contactId, param.channelType, param.pricingType, param.productType, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Query offers with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query offers
     * @param param the request object
     */
    public queryOffersWithHttpInfo(param: OfferApiQueryOffersRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseOrmWorkloadOffer>> {
        return this.api.queryOffersWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.fields, param.q, param.s, param.search,  options).toPromise();
    }

    /**
     * Query offers with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query offers
     * @param param the request object
     */
    public queryOffers(param: OfferApiQueryOffersRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseOrmWorkloadOffer> {
        return this.api.queryOffers(param.orgId, param.pageSize, param.pageNumber, param.fields, param.q, param.s, param.search,  options).toPromise();
    }

    /**
     * Send offer notifications to the given contact ids. If contactIDs is empty, send notifications to all contacts of the offer.
     * notify offer contacts
     * @param param the request object
     */
    public sendOfferNotificationsWithHttpInfo(param: OfferApiSendOfferNotificationsRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.sendOfferNotificationsWithHttpInfo(param.orgId, param.offerId, param.contactIDs,  options).toPromise();
    }

    /**
     * Send offer notifications to the given contact ids. If contactIDs is empty, send notifications to all contacts of the offer.
     * notify offer contacts
     * @param param the request object
     */
    public sendOfferNotifications(param: OfferApiSendOfferNotificationsRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.sendOfferNotifications(param.orgId, param.offerId, param.contactIDs,  options).toPromise();
    }

    /**
     * Sync the given offer from its partner. Such as AWS marketplace, Azure marketplace or GCP marketplace.
     * Sync Offer
     * @param param the request object
     */
    public syncOfferWithHttpInfo(param: OfferApiSyncOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.syncOfferWithHttpInfo(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * Sync the given offer from its partner. Such as AWS marketplace, Azure marketplace or GCP marketplace.
     * Sync Offer
     * @param param the request object
     */
    public syncOffer(param: OfferApiSyncOfferRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.syncOffer(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * Update the meta info of the given offer.
     * update offer meta info
     * @param param the request object
     */
    public updateOfferMetaInfoWithHttpInfo(param: OfferApiUpdateOfferMetaInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadMetaInfo>> {
        return this.api.updateOfferMetaInfoWithHttpInfo(param.orgId, param.offerId, param.data,  options).toPromise();
    }

    /**
     * Update the meta info of the given offer.
     * update offer meta info
     * @param param the request object
     */
    public updateOfferMetaInfo(param: OfferApiUpdateOfferMetaInfoRequest, options?: ConfigurationOptions): Promise<WorkloadMetaInfo> {
        return this.api.updateOfferMetaInfo(param.orgId, param.offerId, param.data,  options).toPromise();
    }

    /**
     * Add new usage dimensions or update existing dimension rates (at negotiated rates) on a released AWS private offer. AWS validates whether modifying an existing dimension is permitted. A new dimension must already exist on the product\'s public offer.
     * Update offer pricing (unified format)
     * @param param the request object
     */
    public updateOfferPriceWithHttpInfo(param: OfferApiUpdateOfferPriceRequest, options?: ConfigurationOptions): Promise<HttpInfo<UpdateProductPriceResponse>> {
        return this.api.updateOfferPriceWithHttpInfo(param.orgId, param.offerId, param.data,  options).toPromise();
    }

    /**
     * Add new usage dimensions or update existing dimension rates (at negotiated rates) on a released AWS private offer. AWS validates whether modifying an existing dimension is permitted. A new dimension must already exist on the product\'s public offer.
     * Update offer pricing (unified format)
     * @param param the request object
     */
    public updateOfferPrice(param: OfferApiUpdateOfferPriceRequest, options?: ConfigurationOptions): Promise<UpdateProductPriceResponse> {
        return this.api.updateOfferPrice(param.orgId, param.offerId, param.data,  options).toPromise();
    }

}

import { ObservableOfferSetApi } from "./ObservableAPI";
import { OfferSetApiRequestFactory, OfferSetApiResponseProcessor} from "../apis/OfferSetApi";

export interface OfferSetApiCreateOfferSetRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferSetApicreateOfferSet
     */
    orgId: string
    /**
     * OfferSet to create
     * @type CreateOfferSetParams
     * @memberof OfferSetApicreateOfferSet
     */
    data: CreateOfferSetParams
}

export interface OfferSetApiGetOfferSetRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferSetApigetOfferSet
     */
    orgId: string
    /**
     * Offer Set ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferSetApigetOfferSet
     */
    offerSetId: string
}

export interface OfferSetApiListOfferSetsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OfferSetApilistOfferSets
     */
    orgId: string
    /**
     * Number of items per page (default 10, max 1000)
     * Defaults to: undefined
     * @type number
     * @memberof OfferSetApilistOfferSets
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof OfferSetApilistOfferSets
     */
    pageNumber?: number
    /**
     * LISP-style filter expression (e.g., (&#x3D; status \&#39;ACTIVE\&#39;)); an unparsable filter returns 400, text after the first complete expression is ignored, and a filter on an unknown field returns 500
     * Defaults to: undefined
     * @type string
     * @memberof OfferSetApilistOfferSets
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;). Unless creation_time is one of them, creation_time descending is added as the last sort key.
     * Defaults to: undefined
     * @type string
     * @memberof OfferSetApilistOfferSets
     */
    s?: string
}

export class ObjectOfferSetApi {
    private api: ObservableOfferSetApi

    public constructor(configuration: Configuration, requestFactory?: OfferSetApiRequestFactory, responseProcessor?: OfferSetApiResponseProcessor) {
        this.api = new ObservableOfferSetApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create an offer set: 2 to 15 private offers created together, at most one per product. All products must have the same partner, service and partner account, and on AWS every offer must list the same buyerAwsAccountIds. info.buyerNotes is required (at most 1000 bytes), metaInfo.internalNote is at most 1000 bytes, and each offer is validated as in CreateOffer and takes the offer set\'s expireTime. The offer set is saved as DRAFT with its offers; for AWS, creating and releasing it in AWS Marketplace then runs in the background. Returns the offer set with the created offers.
     * Create offer set
     * @param param the request object
     */
    public createOfferSetWithHttpInfo(param: OfferSetApiCreateOfferSetRequest, options?: ConfigurationOptions): Promise<HttpInfo<CreateOfferSetParams>> {
        return this.api.createOfferSetWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create an offer set: 2 to 15 private offers created together, at most one per product. All products must have the same partner, service and partner account, and on AWS every offer must list the same buyerAwsAccountIds. info.buyerNotes is required (at most 1000 bytes), metaInfo.internalNote is at most 1000 bytes, and each offer is validated as in CreateOffer and takes the offer set\'s expireTime. The offer set is saved as DRAFT with its offers; for AWS, creating and releasing it in AWS Marketplace then runs in the background. Returns the offer set with the created offers.
     * Create offer set
     * @param param the request object
     */
    public createOfferSet(param: OfferSetApiCreateOfferSetRequest, options?: ConfigurationOptions): Promise<CreateOfferSetParams> {
        return this.api.createOfferSet(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Get the offer set by the given offer set ID, with its offers. An offer that cannot be read is left out of offers.
     * Get offer set
     * @param param the request object
     */
    public getOfferSetWithHttpInfo(param: OfferSetApiGetOfferSetRequest, options?: ConfigurationOptions): Promise<HttpInfo<CreateOfferSetParams>> {
        return this.api.getOfferSetWithHttpInfo(param.orgId, param.offerSetId,  options).toPromise();
    }

    /**
     * Get the offer set by the given offer set ID, with its offers. An offer that cannot be read is left out of offers.
     * Get offer set
     * @param param the request object
     */
    public getOfferSet(param: OfferSetApiGetOfferSetRequest, options?: ConfigurationOptions): Promise<CreateOfferSetParams> {
        return this.api.getOfferSet(param.orgId, param.offerSetId,  options).toPromise();
    }

    /**
     * List offer sets under the given organization with filtering, sorting, and pagination using CRUD query language.
     * List offer sets
     * @param param the request object
     */
    public listOfferSetsWithHttpInfo(param: OfferSetApiListOfferSetsRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseOrmWorkloadOfferSet>> {
        return this.api.listOfferSetsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * List offer sets under the given organization with filtering, sorting, and pagination using CRUD query language.
     * List offer sets
     * @param param the request object
     */
    public listOfferSets(param: OfferSetApiListOfferSetsRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseOrmWorkloadOfferSet> {
        return this.api.listOfferSets(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

}

import { ObservableOperationApi } from "./ObservableAPI";
import { OperationApiRequestFactory, OperationApiResponseProcessor} from "../apis/OperationApi";

export interface OperationApiGetOperationV2Request {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OperationApigetOperationV2
     */
    orgId: string
    /**
     * Temporal Workflow ID
     * Defaults to: undefined
     * @type string
     * @memberof OperationApigetOperationV2
     */
    operationId: string
    /**
     * Temporal run ID of the workflow
     * Defaults to: undefined
     * @type string
     * @memberof OperationApigetOperationV2
     */
    runId?: string
    /**
     * Include data aggregated from all child workflows (1 level), default false
     * Defaults to: undefined
     * @type boolean
     * @memberof OperationApigetOperationV2
     */
    hasChildren?: boolean
    /**
     * Return the failure reason of a Failed, Terminated, TimedOut or Canceled operation in message, default false
     * Defaults to: undefined
     * @type boolean
     * @memberof OperationApigetOperationV2
     */
    includeErrorDetails?: boolean
}

export interface OperationApiListOperationHistoryV2Request {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OperationApilistOperationHistoryV2
     */
    orgId: string
    /**
     * Temporal Workflow ID
     * Defaults to: undefined
     * @type string
     * @memberof OperationApilistOperationHistoryV2
     */
    operationId: string
}

export interface OperationApiListOperationsV2Request {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OperationApilistOperationsV2
     */
    orgId: string
    /**
     * Supports logical operators (and/or) and comparison operators (&#x3D;, !&#x3D;, in, not_in).
     * @type ListOperationsV2Request
     * @memberof OperationApilistOperationsV2
     */
    request: ListOperationsV2Request
}

export class ObjectOperationApi {
    private api: ObservableOperationApi

    public constructor(configuration: Configuration, requestFactory?: OperationApiRequestFactory, responseProcessor?: OperationApiResponseProcessor) {
        this.api = new ObservableOperationApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Get the details of a Temporal workflow operation by operation ID. Optionally include child workflow data.
     * get operation details
     * @param param the request object
     */
    public getOperationV2WithHttpInfo(param: OperationApiGetOperationV2Request, options?: ConfigurationOptions): Promise<HttpInfo<Operation>> {
        return this.api.getOperationV2WithHttpInfo(param.orgId, param.operationId, param.runId, param.hasChildren, param.includeErrorDetails,  options).toPromise();
    }

    /**
     * Get the details of a Temporal workflow operation by operation ID. Optionally include child workflow data.
     * get operation details
     * @param param the request object
     */
    public getOperationV2(param: OperationApiGetOperationV2Request, options?: ConfigurationOptions): Promise<Operation> {
        return this.api.getOperationV2(param.orgId, param.operationId, param.runId, param.hasChildren, param.includeErrorDetails,  options).toPromise();
    }

    /**
     * Get the history events for a Temporal workflow operation by operation ID.
     * get operation history events
     * @param param the request object
     */
    public listOperationHistoryV2WithHttpInfo(param: OperationApiListOperationHistoryV2Request, options?: ConfigurationOptions): Promise<HttpInfo<OperationEventsResponse>> {
        return this.api.listOperationHistoryV2WithHttpInfo(param.orgId, param.operationId,  options).toPromise();
    }

    /**
     * Get the history events for a Temporal workflow operation by operation ID.
     * get operation history events
     * @param param the request object
     */
    public listOperationHistoryV2(param: OperationApiListOperationHistoryV2Request, options?: ConfigurationOptions): Promise<OperationEventsResponse> {
        return this.api.listOperationHistoryV2(param.orgId, param.operationId,  options).toPromise();
    }

    /**
     * List or search workflow operations with filter expressions.
     * list operations with filters
     * @param param the request object
     */
    public listOperationsV2WithHttpInfo(param: OperationApiListOperationsV2Request, options?: ConfigurationOptions): Promise<HttpInfo<ListOperationsResponse>> {
        return this.api.listOperationsV2WithHttpInfo(param.orgId, param.request,  options).toPromise();
    }

    /**
     * List or search workflow operations with filter expressions.
     * list operations with filters
     * @param param the request object
     */
    public listOperationsV2(param: OperationApiListOperationsV2Request, options?: ConfigurationOptions): Promise<ListOperationsResponse> {
        return this.api.listOperationsV2(param.orgId, param.request,  options).toPromise();
    }

}

import { ObservableOrganizationApi } from "./ObservableAPI";
import { OrganizationApiRequestFactory, OrganizationApiResponseProcessor} from "../apis/OrganizationApi";

export interface OrganizationApiGetOnboardingStatusRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OrganizationApigetOnboardingStatus
     */
    orgId: string
}

export interface OrganizationApiGetOrganizationLicensesAndServicesRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OrganizationApigetOrganizationLicensesAndServices
     */
    orgId: string
}

export interface OrganizationApiListOrganizationsRequest {
}

export interface OrganizationApiListUsersByOrganizationRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OrganizationApilistUsersByOrganization
     */
    orgId: string
}

export interface OrganizationApiUpdateOnboardingInfoRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof OrganizationApiupdateOnboardingInfo
     */
    orgId: string
    /**
     * Onboarding intent update
     * @type UpdateOnboardingInfoParams
     * @memberof OrganizationApiupdateOnboardingInfo
     */
    data: UpdateOnboardingInfoParams
}

export class ObjectOrganizationApi {
    private api: ObservableOrganizationApi

    public constructor(configuration: Configuration, requestFactory?: OrganizationApiRequestFactory, responseProcessor?: OrganizationApiResponseProcessor) {
        this.api = new ObservableOrganizationApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Returns the six-step Get Started checklist state (account, marketplace, crm, notification, readiness, goLive), derived live from the organization\'s actual configuration, plus per-check readiness detail with actionable reasons. Read-only. Use it to answer which onboarding step is incomplete and why. Distinct from VerifyIntegration, which actively re-verifies a single integration\'s credentials. Available for seller organizations; buyer, reseller and partner organizations receive 404.
     * Get the organization\'s Get Started onboarding status.
     * @param param the request object
     */
    public getOnboardingStatusWithHttpInfo(param: OrganizationApiGetOnboardingStatusRequest, options?: ConfigurationOptions): Promise<HttpInfo<OnboardingStatus>> {
        return this.api.getOnboardingStatusWithHttpInfo(param.orgId,  options).toPromise();
    }

    /**
     * Returns the six-step Get Started checklist state (account, marketplace, crm, notification, readiness, goLive), derived live from the organization\'s actual configuration, plus per-check readiness detail with actionable reasons. Read-only. Use it to answer which onboarding step is incomplete and why. Distinct from VerifyIntegration, which actively re-verifies a single integration\'s credentials. Available for seller organizations; buyer, reseller and partner organizations receive 404.
     * Get the organization\'s Get Started onboarding status.
     * @param param the request object
     */
    public getOnboardingStatus(param: OrganizationApiGetOnboardingStatusRequest, options?: ConfigurationOptions): Promise<OnboardingStatus> {
        return this.api.getOnboardingStatus(param.orgId,  options).toPromise();
    }

    /**
     * Customer-facing read endpoint returning the requesting organization\'s services snapshot — every catalog service with availability, enablement, the current-period quota usage, remaining/overage minutes, and the full Professional Services quota-period list. Access is gated by org-membership auth: the caller must be a member of {orgId}, and the endpoint returns data only for the caller\'s own organization.
     * Get the current organization\'s services and quotas
     * @param param the request object
     */
    public getOrganizationLicensesAndServicesWithHttpInfo(param: OrganizationApiGetOrganizationLicensesAndServicesRequest, options?: ConfigurationOptions): Promise<HttpInfo<GetOrganizationLicensesAndServicesResponse>> {
        return this.api.getOrganizationLicensesAndServicesWithHttpInfo(param.orgId,  options).toPromise();
    }

    /**
     * Customer-facing read endpoint returning the requesting organization\'s services snapshot — every catalog service with availability, enablement, the current-period quota usage, remaining/overage minutes, and the full Professional Services quota-period list. Access is gated by org-membership auth: the caller must be a member of {orgId}, and the endpoint returns data only for the caller\'s own organization.
     * Get the current organization\'s services and quotas
     * @param param the request object
     */
    public getOrganizationLicensesAndServices(param: OrganizationApiGetOrganizationLicensesAndServicesRequest, options?: ConfigurationOptions): Promise<GetOrganizationLicensesAndServicesResponse> {
        return this.api.getOrganizationLicensesAndServices(param.orgId,  options).toPromise();
    }

    /**
     * List all organizations (also known as accounts or tenants) that the authenticated caller has access to. Returns organization details including name, status, cloud marketplace partners, and settings. Use this to discover which organizations you can operate on before calling org-scoped APIs like ListProducts, ListOffers, or ListEntitlements. The caller can be a user (returns orgs the user is a member of) or an API client (returns orgs the API client is authorized for).
     * List organizations the current user or API client belongs to
     * @param param the request object
     */
    public listOrganizationsWithHttpInfo(param: OrganizationApiListOrganizationsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<Array<ListOrganizationsByUserRow>>> {
        return this.api.listOrganizationsWithHttpInfo( options).toPromise();
    }

    /**
     * List all organizations (also known as accounts or tenants) that the authenticated caller has access to. Returns organization details including name, status, cloud marketplace partners, and settings. Use this to discover which organizations you can operate on before calling org-scoped APIs like ListProducts, ListOffers, or ListEntitlements. The caller can be a user (returns orgs the user is a member of) or an API client (returns orgs the API client is authorized for).
     * List organizations the current user or API client belongs to
     * @param param the request object
     */
    public listOrganizations(param: OrganizationApiListOrganizationsRequest = {}, options?: ConfigurationOptions): Promise<Array<ListOrganizationsByUserRow>> {
        return this.api.listOrganizations( options).toPromise();
    }

    /**
     * List all users under the given organization. Each user includes id, firstName, lastName, email, userRole, and login/join times. Use this to find a user\'s ID from their email address.
     * List users by organization
     * @param param the request object
     */
    public listUsersByOrganizationWithHttpInfo(param: OrganizationApiListUsersByOrganizationRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<any>>> {
        return this.api.listUsersByOrganizationWithHttpInfo(param.orgId,  options).toPromise();
    }

    /**
     * List all users under the given organization. Each user includes id, firstName, lastName, email, userRole, and login/join times. Use this to find a user\'s ID from their email address.
     * List users by organization
     * @param param the request object
     */
    public listUsersByOrganization(param: OrganizationApiListUsersByOrganizationRequest, options?: ConfigurationOptions): Promise<Array<any>> {
        return this.api.listUsersByOrganization(param.orgId,  options).toPromise();
    }

    /**
     * Updates the Get Started checklist intent for the organization. Only skippedSteps and dismissed are writable; omitted fields are left unchanged, and a body carrying any other field is rejected with 400.  skippedSteps is a FULL REPLACEMENT array, not a delta: whatever you send becomes the complete set of skipped steps, and omitting a step un-skips it. Build it from the skippedSteps array that GetOnboardingStatus returns — that field is the raw persisted intent, and rebuilding the array from the visible step states instead silently erases intent hidden behind steps that have since completed. Valid values are crm and notification.  The update is organization-scoped: any member\'s change applies to the whole organization, and there is no optimistic-concurrency check — the last write wins. Read with GetOnboardingStatus, modify, then write in one exchange; a copy held across another member\'s write is stale. Available for seller organizations; buyer, reseller and partner organizations receive 404.
     * Update the organization\'s onboarding intent (skip/dismiss).
     * @param param the request object
     */
    public updateOnboardingInfoWithHttpInfo(param: OrganizationApiUpdateOnboardingInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<OnboardingInfo>> {
        return this.api.updateOnboardingInfoWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Updates the Get Started checklist intent for the organization. Only skippedSteps and dismissed are writable; omitted fields are left unchanged, and a body carrying any other field is rejected with 400.  skippedSteps is a FULL REPLACEMENT array, not a delta: whatever you send becomes the complete set of skipped steps, and omitting a step un-skips it. Build it from the skippedSteps array that GetOnboardingStatus returns — that field is the raw persisted intent, and rebuilding the array from the visible step states instead silently erases intent hidden behind steps that have since completed. Valid values are crm and notification.  The update is organization-scoped: any member\'s change applies to the whole organization, and there is no optimistic-concurrency check — the last write wins. Read with GetOnboardingStatus, modify, then write in one exchange; a copy held across another member\'s write is stale. Available for seller organizations; buyer, reseller and partner organizations receive 404.
     * Update the organization\'s onboarding intent (skip/dismiss).
     * @param param the request object
     */
    public updateOnboardingInfo(param: OrganizationApiUpdateOnboardingInfoRequest, options?: ConfigurationOptions): Promise<OnboardingInfo> {
        return this.api.updateOnboardingInfo(param.orgId, param.data,  options).toPromise();
    }

}

import { ObservableProductApi } from "./ObservableAPI";
import { ProductApiRequestFactory, ProductApiResponseProcessor} from "../apis/ProductApi";

export interface ProductApiCreateOrUpdateDraftProductRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApicreateOrUpdateDraftProduct
     */
    orgId: string
    /**
     * the draft product to create
     * @type WorkloadProduct
     * @memberof ProductApicreateOrUpdateDraftProduct
     */
    data: WorkloadProduct
}

export interface ProductApiCreateProductRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApicreateProduct
     */
    orgId: string
    /**
     * the product to create
     * @type WorkloadProduct
     * @memberof ProductApicreateProduct
     */
    data: WorkloadProduct
}

export interface ProductApiDeleteProductRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApideleteProduct
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApideleteProduct
     */
    productId: string
}

export interface ProductApiGetProductRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApigetProduct
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApigetProduct
     */
    productId: string
    /**
     * Response format: \&#39;lite\&#39; or \&#39;full\&#39; (default: full). \&#39;lite\&#39; drops Info.Dimensions, which can be several MB for an aggregator-shaped product (e.g. a bundle with thousands of GCP metering dimensions). It also skips the optional AWS publish lookup. Full Limited AWS SaaS responses enrich info.pendingSubmission using a 1-minute cache and a 30-second lookup deadline; lookup failures omit this optional metadata.
     * Defaults to: undefined
     * @type string
     * @memberof ProductApigetProduct
     */
    view?: string
}

export interface ProductApiListProductMeteringDimensionsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProductMeteringDimensions
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProductMeteringDimensions
     */
    productId: string
}

export interface ProductApiListProductsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProducts
     */
    orgId: string
    /**
     * Filter by partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;STRIPE&#39;
     * @memberof ProductApilistProducts
     */
    partner?: 'AWS' | 'AZURE' | 'GCP' | 'STRIPE'
    /**
     * List pagination size, default 100, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof ProductApilistProducts
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof ProductApilistProducts
     */
    offset?: number
    /**
     * Response format: \&#39;lite\&#39; or \&#39;full\&#39; (default: full). \&#39;lite\&#39; excludes info/metaInfo fields.
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProducts
     */
    view?: string
    /**
     * Enable product filtering for create offer purpose
     * Defaults to: undefined
     * @type boolean
     * @memberof ProductApilistProducts
     */
    forCreateOffer?: boolean
    /**
     * Salesforce Opportunity ID for product filtering (used with forCreateOffer&#x3D;true)
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProducts
     */
    salesforceOpportunityId?: string
    /**
     * Salesforce Quote ID for product filtering (used with forCreateOffer&#x3D;true)
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProducts
     */
    salesforceQuoteId?: string
    /**
     * HubSpot Deal ID for product filtering (used with forCreateOffer&#x3D;true)
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProducts
     */
    hubspotDealId?: string
    /**
     * Microsoft Dynamics 365 Opportunity GUID for product filtering (used with forCreateOffer&#x3D;true)
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProducts
     */
    dynamics365OpportunityId?: string
    /**
     * Admin only, with forCreateOffer&#x3D;true: preview this unsaved List Products Filter script; the saved one is not used for this request. Preview does not fall back: a script that matches nothing returns [] and a script that throws or sets a non-string-array productIds returns 400 with the JavaScript error. The URL-encoded script must fit the 16 KB request-line-plus-headers limit.
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProducts
     */
    listProductFilterScript?: string
}

export interface ProductApiListProductsByPartnerRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApilistProductsByPartner
     */
    orgId: string
    /**
     * Cloud Partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39;
     * @memberof ProductApilistProductsByPartner
     */
    partner: 'AWS' | 'AZURE' | 'GCP'
}

export interface ProductApiPublishProductRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApipublishProduct
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApipublishProduct
     */
    productId: string
    /**
     * the product to publish
     * @type WorkloadProduct
     * @memberof ProductApipublishProduct
     */
    data: WorkloadProduct
}

export interface ProductApiQueryProductsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiqueryProducts
     */
    orgId: string
    /**
     * Number of items per page (default 10, max 200)
     * Defaults to: undefined
     * @type number
     * @memberof ProductApiqueryProducts
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof ProductApiqueryProducts
     */
    pageNumber?: number
    /**
     * Comma-separated fields to return (e.g., \&#39;id,name,status\&#39;). Dot notation supported. Ignored when forCreateOffer&#x3D;true.
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiqueryProducts
     */
    fields?: string
    /**
     * LISP-style filter expression (e.g., \&#39;(&#x3D; partner \\
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiqueryProducts
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiqueryProducts
     */
    s?: string
    /**
     * When true, runs the per-org JS filter (FilterProductsForCreateOffer) on the page. fields&#x3D; is ignored at the DB-SELECT level so the JS sandbox sees complete records.
     * Defaults to: undefined
     * @type boolean
     * @memberof ProductApiqueryProducts
     */
    forCreateOffer?: boolean
    /**
     * Forwarded to the JS sandbox as $salesforceOpportunityId. Only used when forCreateOffer&#x3D;true.
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiqueryProducts
     */
    salesforceOpportunityId?: string
    /**
     * Forwarded to the JS sandbox as $salesforceQuoteId. Only used when forCreateOffer&#x3D;true.
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiqueryProducts
     */
    salesforceQuoteId?: string
    /**
     * Forwarded to the JS sandbox as $hubspotDealId. Only used when forCreateOffer&#x3D;true.
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiqueryProducts
     */
    hubspotDealId?: string
    /**
     * Forwarded to the JS sandbox as $dynamics365OpportunityId (Dataverse opportunity GUID). Only used when forCreateOffer&#x3D;true.
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiqueryProducts
     */
    dynamics365OpportunityId?: string
}

export interface ProductApiUpdateProductRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProduct
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProduct
     */
    productId: string
    /**
     * the product to update
     * @type WorkloadProduct
     * @memberof ProductApiupdateProduct
     */
    data: WorkloadProduct
}

export interface ProductApiUpdateProductFulfillmentUrlRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductFulfillmentUrl
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductFulfillmentUrl
     */
    productId: string
    /**
     * Update Product Params
     * @type UpdateProductParams
     * @memberof ProductApiupdateProductFulfillmentUrl
     */
    data: UpdateProductParams
}

export interface ProductApiUpdateProductMetaInfoRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductMetaInfo
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductMetaInfo
     */
    productId: string
    /**
     * Product meta info to update
     * @type WorkloadMetaInfo
     * @memberof ProductApiupdateProductMetaInfo
     */
    data: WorkloadMetaInfo
}

export interface ProductApiUpdateProductPriceRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductPrice
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductPrice
     */
    productId: string
    /**
     * the unified pricing changes
     * @type UpdateProductPriceRequest
     * @memberof ProductApiupdateProductPrice
     */
    data: UpdateProductPriceRequest
}

export interface ProductApiUpdateProductPricingRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductPricing
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductPricing
     */
    productId: string
    /**
     * the product with updated pricing
     * @type WorkloadProduct
     * @memberof ProductApiupdateProductPricing
     */
    data: WorkloadProduct
}

export interface ProductApiUpdateProductTargetingRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductTargeting
     */
    orgId: string
    /**
     * Product ID
     * Defaults to: undefined
     * @type string
     * @memberof ProductApiupdateProductTargeting
     */
    productId: string
    /**
     * the complete buyer allowlist
     * @type UpdateProductTargetingRequest
     * @memberof ProductApiupdateProductTargeting
     */
    data: UpdateProductTargetingRequest
}

export class ObjectProductApi {
    private api: ObservableProductApi

    public constructor(configuration: Configuration, requestFactory?: ProductApiRequestFactory, responseProcessor?: ProductApiResponseProcessor) {
        this.api = new ObservableProductApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new draft product or update the existing draft product. When updating draft product, the product.ID is required. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.
     * create or update draft product
     * @param param the request object
     */
    public createOrUpdateDraftProductWithHttpInfo(param: ProductApiCreateOrUpdateDraftProductRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadProduct>> {
        return this.api.createOrUpdateDraftProductWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a new draft product or update the existing draft product. When updating draft product, the product.ID is required. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.
     * create or update draft product
     * @param param the request object
     */
    public createOrUpdateDraftProduct(param: ProductApiCreateOrUpdateDraftProductRequest, options?: ConfigurationOptions): Promise<WorkloadProduct> {
        return this.api.createOrUpdateDraftProduct(param.orgId, param.data,  options).toPromise();
    }

    /**
     * create a new product in the marketplace. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.
     * create product
     * @param param the request object
     */
    public createProductWithHttpInfo(param: ProductApiCreateProductRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadProduct>> {
        return this.api.createProductWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * create a new product in the marketplace. For Azure products, put all product data in info.azureProductResource. Do not send info.azureProduct (legacy format); a payload with only info.azureProduct is rejected with 400.
     * create product
     * @param param the request object
     */
    public createProduct(param: ProductApiCreateProductRequest, options?: ConfigurationOptions): Promise<WorkloadProduct> {
        return this.api.createProduct(param.orgId, param.data,  options).toPromise();
    }

    /**
     * The product is soft deleted (marked as DELETED status) in Suger service. only the products with non PUBLIC status are allowed to be deleted.
     * delete product
     * @param param the request object
     */
    public deleteProductWithHttpInfo(param: ProductApiDeleteProductRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.deleteProductWithHttpInfo(param.orgId, param.productId,  options).toPromise();
    }

    /**
     * The product is soft deleted (marked as DELETED status) in Suger service. only the products with non PUBLIC status are allowed to be deleted.
     * delete product
     * @param param the request object
     */
    public deleteProduct(param: ProductApiDeleteProductRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.deleteProduct(param.orgId, param.productId,  options).toPromise();
    }

    /**
     * get product by product id
     * get product
     * @param param the request object
     */
    public getProductWithHttpInfo(param: ProductApiGetProductRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadProduct>> {
        return this.api.getProductWithHttpInfo(param.orgId, param.productId, param.view,  options).toPromise();
    }

    /**
     * get product by product id
     * get product
     * @param param the request object
     */
    public getProduct(param: ProductApiGetProductRequest, options?: ConfigurationOptions): Promise<WorkloadProduct> {
        return this.api.getProduct(param.orgId, param.productId, param.view,  options).toPromise();
    }

    /**
     * list all metering dimensions of the given product
     * list metering dimensions of product
     * @param param the request object
     */
    public listProductMeteringDimensionsWithHttpInfo(param: ProductApiListProductMeteringDimensionsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<MeteringDimension>>> {
        return this.api.listProductMeteringDimensionsWithHttpInfo(param.orgId, param.productId,  options).toPromise();
    }

    /**
     * list all metering dimensions of the given product
     * list metering dimensions of product
     * @param param the request object
     */
    public listProductMeteringDimensions(param: ProductApiListProductMeteringDimensionsRequest, options?: ConfigurationOptions): Promise<Array<MeteringDimension>> {
        return this.api.listProductMeteringDimensions(param.orgId, param.productId,  options).toPromise();
    }

    /**
     * List products under the given organization. NOTE: limit defaults to 100 (max 1000) — always pass one, and a single call returns at most one page, never the whole catalogue. Use QueryProducts when you need to select fields, sort, or filter: this endpoint returns whole records in no particular order.
     * list products
     * @param param the request object
     */
    public listProductsWithHttpInfo(param: ProductApiListProductsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<WorkloadProduct>>> {
        return this.api.listProductsWithHttpInfo(param.orgId, param.partner, param.limit, param.offset, param.view, param.forCreateOffer, param.salesforceOpportunityId, param.salesforceQuoteId, param.hubspotDealId, param.dynamics365OpportunityId, param.listProductFilterScript,  options).toPromise();
    }

    /**
     * List products under the given organization. NOTE: limit defaults to 100 (max 1000) — always pass one, and a single call returns at most one page, never the whole catalogue. Use QueryProducts when you need to select fields, sort, or filter: this endpoint returns whole records in no particular order.
     * list products
     * @param param the request object
     */
    public listProducts(param: ProductApiListProductsRequest, options?: ConfigurationOptions): Promise<Array<WorkloadProduct>> {
        return this.api.listProducts(param.orgId, param.partner, param.limit, param.offset, param.view, param.forCreateOffer, param.salesforceOpportunityId, param.salesforceQuoteId, param.hubspotDealId, param.dynamics365OpportunityId, param.listProductFilterScript,  options).toPromise();
    }

    /**
     * List all products under the given organization and cloud partner. Returns every matching product with every field and takes NO pagination. Use QueryProducts with q=(= partner \"AZURE\") and page_size — the partner filter is the only thing this endpoint adds, and q expresses it with a limit.
     * list products by partner
     * @param param the request object
     */
    public listProductsByPartnerWithHttpInfo(param: ProductApiListProductsByPartnerRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<WorkloadProduct>>> {
        return this.api.listProductsByPartnerWithHttpInfo(param.orgId, param.partner,  options).toPromise();
    }

    /**
     * List all products under the given organization and cloud partner. Returns every matching product with every field and takes NO pagination. Use QueryProducts with q=(= partner \"AZURE\") and page_size — the partner filter is the only thing this endpoint adds, and q expresses it with a limit.
     * list products by partner
     * @param param the request object
     */
    public listProductsByPartner(param: ProductApiListProductsByPartnerRequest, options?: ConfigurationOptions): Promise<Array<WorkloadProduct>> {
        return this.api.listProductsByPartner(param.orgId, param.partner,  options).toPromise();
    }

    /**
     * publish the given product to the public status in the marketplace
     * publish product
     * @param param the request object
     */
    public publishProductWithHttpInfo(param: ProductApiPublishProductRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadProduct>> {
        return this.api.publishProductWithHttpInfo(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * publish the given product to the public status in the marketplace
     * publish product
     * @param param the request object
     */
    public publishProduct(param: ProductApiPublishProductRequest, options?: ConfigurationOptions): Promise<WorkloadProduct> {
        return this.api.publishProduct(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * Query products with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query products
     * @param param the request object
     */
    public queryProductsWithHttpInfo(param: ProductApiQueryProductsRequest, options?: ConfigurationOptions): Promise<HttpInfo<CrudListBaseResponseOrmProduct>> {
        return this.api.queryProductsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.fields, param.q, param.s, param.forCreateOffer, param.salesforceOpportunityId, param.salesforceQuoteId, param.hubspotDealId, param.dynamics365OpportunityId,  options).toPromise();
    }

    /**
     * Query products with filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query products
     * @param param the request object
     */
    public queryProducts(param: ProductApiQueryProductsRequest, options?: ConfigurationOptions): Promise<CrudListBaseResponseOrmProduct> {
        return this.api.queryProducts(param.orgId, param.pageSize, param.pageNumber, param.fields, param.q, param.s, param.forCreateOffer, param.salesforceOpportunityId, param.salesforceQuoteId, param.hubspotDealId, param.dynamics365OpportunityId,  options).toPromise();
    }

    /**
     * update product info, no price update is allowed via this API.
     * update product
     * @param param the request object
     */
    public updateProductWithHttpInfo(param: ProductApiUpdateProductRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadProduct>> {
        return this.api.updateProductWithHttpInfo(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * update product info, no price update is allowed via this API.
     * update product
     * @param param the request object
     */
    public updateProduct(param: ProductApiUpdateProductRequest, options?: ConfigurationOptions): Promise<WorkloadProduct> {
        return this.api.updateProduct(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * update the fulfillment url of the given product
     * update product fulfillment url
     * @param param the request object
     */
    public updateProductFulfillmentUrlWithHttpInfo(param: ProductApiUpdateProductFulfillmentUrlRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadProduct>> {
        return this.api.updateProductFulfillmentUrlWithHttpInfo(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * update the fulfillment url of the given product
     * update product fulfillment url
     * @param param the request object
     */
    public updateProductFulfillmentUrl(param: ProductApiUpdateProductFulfillmentUrlRequest, options?: ConfigurationOptions): Promise<WorkloadProduct> {
        return this.api.updateProductFulfillmentUrl(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * Update the meta info of the given product.
     * update product meta info
     * @param param the request object
     */
    public updateProductMetaInfoWithHttpInfo(param: ProductApiUpdateProductMetaInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadMetaInfo>> {
        return this.api.updateProductMetaInfoWithHttpInfo(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * Update the meta info of the given product.
     * update product meta info
     * @param param the request object
     */
    public updateProductMetaInfo(param: ProductApiUpdateProductMetaInfoRequest, options?: ConfigurationOptions): Promise<WorkloadMetaInfo> {
        return this.api.updateProductMetaInfo(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * Update AWS or Azure product pricing with one partner-agnostic request (plans[] with commits + dimensions). Azure auto-goes-live. Set skipProductUpdate (without plans) to leave the list price unchanged and instead re-apply each AWS private offer\'s stored discount to the current list price of the product\'s usage dimensions; offers priced with committed or upfront terms are not re-priced.
     * Update product pricing (unified format)
     * @param param the request object
     */
    public updateProductPriceWithHttpInfo(param: ProductApiUpdateProductPriceRequest, options?: ConfigurationOptions): Promise<HttpInfo<UpdateProductPriceResponse>> {
        return this.api.updateProductPriceWithHttpInfo(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * Update AWS or Azure product pricing with one partner-agnostic request (plans[] with commits + dimensions). Azure auto-goes-live. Set skipProductUpdate (without plans) to leave the list price unchanged and instead re-apply each AWS private offer\'s stored discount to the current list price of the product\'s usage dimensions; offers priced with committed or upfront terms are not re-priced.
     * Update product pricing (unified format)
     * @param param the request object
     */
    public updateProductPrice(param: ProductApiUpdateProductPriceRequest, options?: ConfigurationOptions): Promise<UpdateProductPriceResponse> {
        return this.api.updateProductPrice(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * update product pricing/terms info.
     * update product pricing
     * @param param the request object
     */
    public updateProductPricingWithHttpInfo(param: ProductApiUpdateProductPricingRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadProduct>> {
        return this.api.updateProductPricingWithHttpInfo(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * update product pricing/terms info.
     * update product pricing
     * @param param the request object
     */
    public updateProductPricing(param: ProductApiUpdateProductPricingRequest, options?: ConfigurationOptions): Promise<WorkloadProduct> {
        return this.api.updateProductPricing(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * Replace the buyer AWS accounts allowlisted to view and subscribe to a Limited-visibility AWS SaaS listing. buyerAwsAccountIds is required and is the complete allowlist: accounts not in it are removed, and an explicit empty array clears every account the seller added. Supported for AWS SaaS listings only, and only while the listing is still Limited. AWS keeps no allowlist for professional services listings, and AMI, container and machine-learning listings are not supported yet. The change is applied asynchronously; the product is marked PENDING_UPDATE and the workflow writes the terminal status.
     * update product allowlist
     * @param param the request object
     */
    public updateProductTargetingWithHttpInfo(param: ProductApiUpdateProductTargetingRequest, options?: ConfigurationOptions): Promise<HttpInfo<OperationExecutionDetails>> {
        return this.api.updateProductTargetingWithHttpInfo(param.orgId, param.productId, param.data,  options).toPromise();
    }

    /**
     * Replace the buyer AWS accounts allowlisted to view and subscribe to a Limited-visibility AWS SaaS listing. buyerAwsAccountIds is required and is the complete allowlist: accounts not in it are removed, and an explicit empty array clears every account the seller added. Supported for AWS SaaS listings only, and only while the listing is still Limited. AWS keeps no allowlist for professional services listings, and AMI, container and machine-learning listings are not supported yet. The change is applied asynchronously; the product is marked PENDING_UPDATE and the workflow writes the terminal status.
     * update product allowlist
     * @param param the request object
     */
    public updateProductTargeting(param: ProductApiUpdateProductTargetingRequest, options?: ConfigurationOptions): Promise<OperationExecutionDetails> {
        return this.api.updateProductTargeting(param.orgId, param.productId, param.data,  options).toPromise();
    }

}

import { ObservableReportApi } from "./ObservableAPI";
import { ReportApiRequestFactory, ReportApiResponseProcessor} from "../apis/ReportApi";

export interface ReportApiGetRevenueReportRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApigetRevenueReport
     */
    orgId: string
    /**
     * Get Revenue Report Params
     * @type GetRevenueReportParams
     * @memberof ReportApigetRevenueReport
     */
    data: GetRevenueReportParams
}

export interface ReportApiListDailyRevenueRecordsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistDailyRevenueRecords
     */
    orgId: string
    /**
     * Cloud Partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;SNOWFLAKE&#39;
     * @memberof ReportApilistDailyRevenueRecords
     */
    partner?: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE'
    /**
     * Filter daily revenue records by the given product ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistDailyRevenueRecords
     */
    productId?: string
    /**
     * Filter daily revenue records by the given buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistDailyRevenueRecords
     */
    buyerId?: string
    /**
     * Filter daily revenue records by the given entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistDailyRevenueRecords
     */
    entitlementId?: string
    /**
     * Filter by ISO 4217 currency code; ALL includes every currency
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistDailyRevenueRecords
     */
    currency?: string
    /**
     * start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistDailyRevenueRecords
     */
    startDate?: string
    /**
     * end date (UTC) in YYYY-MM-DD format, default is today
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistDailyRevenueRecords
     */
    endDate?: string
}

export interface ReportApiListRevenueRecordDetailsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecordDetails
     */
    orgId: string
    /**
     * Cloud Partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;SNOWFLAKE&#39; | &#39;ORACLE&#39;
     * @memberof ReportApilistRevenueRecordDetails
     */
    partner: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE' | 'ORACLE'
    /**
     * Filter revenue record details by the given product ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecordDetails
     */
    productId?: string
    /**
     * Filter revenue record details by the given buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecordDetails
     */
    buyerId?: string
    /**
     * Filter revenue record details by the given entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecordDetails
     */
    entitlementId?: string
    /**
     * start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecordDetails
     */
    startDate?: string
    /**
     * end date (UTC) in YYYY-MM-DD format, default is today
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecordDetails
     */
    endDate?: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof ReportApilistRevenueRecordDetails
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof ReportApilistRevenueRecordDetails
     */
    offset?: number
}

export interface ReportApiListRevenueRecordsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecords
     */
    orgId: string
    /**
     * Cloud Partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;SNOWFLAKE&#39;
     * @memberof ReportApilistRevenueRecords
     */
    partner: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE'
    /**
     * Filter revenue records by the given product ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecords
     */
    productId?: string
    /**
     * Filter revenue records by the given entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecords
     */
    entitlementId?: string
    /**
     * Filter revenue records by the given buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecords
     */
    buyerId?: string
    /**
     * start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecords
     */
    startDate?: string
    /**
     * end date (UTC) in YYYY-MM-DD format, default is today
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistRevenueRecords
     */
    endDate?: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof ReportApilistRevenueRecords
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof ReportApilistRevenueRecords
     */
    offset?: number
}

export interface ReportApiListUsageMeteringDailyRecordsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistUsageMeteringDailyRecords
     */
    orgId: string
    /**
     * Filter by the Cloud Partner
     * Defaults to: undefined
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;SNOWFLAKE&#39;
     * @memberof ReportApilistUsageMeteringDailyRecords
     */
    partner: 'AWS' | 'AZURE' | 'GCP' | 'SNOWFLAKE'
    /**
     * Filter usage metering daily records by the given buyer ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistUsageMeteringDailyRecords
     */
    buyerId?: string
    /**
     * Filter usage metering daily records by the given entitlement ID
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistUsageMeteringDailyRecords
     */
    entitlementId?: string
    /**
     * start date (UTC) in YYYY-MM-DD format, default is 30 days before the endDate
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistUsageMeteringDailyRecords
     */
    startDate?: string
    /**
     * end date (UTC) in YYYY-MM-DD format, default is today
     * Defaults to: undefined
     * @type string
     * @memberof ReportApilistUsageMeteringDailyRecords
     */
    endDate?: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof ReportApilistUsageMeteringDailyRecords
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof ReportApilistUsageMeteringDailyRecords
     */
    offset?: number
}

export class ObjectReportApi {
    private api: ObservableReportApi

    public constructor(configuration: Configuration, requestFactory?: ReportApiRequestFactory, responseProcessor?: ReportApiResponseProcessor) {
        this.api = new ObservableReportApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Get the revenue report of the given organization, product, entitlement, or buyer.
     * get revenue report
     * @param param the request object
     */
    public getRevenueReportWithHttpInfo(param: ReportApiGetRevenueReportRequest, options?: ConfigurationOptions): Promise<HttpInfo<RevenueReport>> {
        return this.api.getRevenueReportWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Get the revenue report of the given organization, product, entitlement, or buyer.
     * get revenue report
     * @param param the request object
     */
    public getRevenueReport(param: ReportApiGetRevenueReportRequest, options?: ConfigurationOptions): Promise<RevenueReport> {
        return this.api.getRevenueReport(param.orgId, param.data,  options).toPromise();
    }

    /**
     * List daily revenue records for an organization within a UTC date range of at most 4030 days. Optionally filter by partner, product, entitlement, buyer, or currency.
     * list daily revenue records
     * @param param the request object
     */
    public listDailyRevenueRecordsWithHttpInfo(param: ReportApiListDailyRevenueRecordsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<RevenueRecord>>> {
        return this.api.listDailyRevenueRecordsWithHttpInfo(param.orgId, param.partner, param.productId, param.buyerId, param.entitlementId, param.currency, param.startDate, param.endDate,  options).toPromise();
    }

    /**
     * List daily revenue records for an organization within a UTC date range of at most 4030 days. Optionally filter by partner, product, entitlement, buyer, or currency.
     * list daily revenue records
     * @param param the request object
     */
    public listDailyRevenueRecords(param: ReportApiListDailyRevenueRecordsRequest, options?: ConfigurationOptions): Promise<Array<RevenueRecord>> {
        return this.api.listDailyRevenueRecords(param.orgId, param.partner, param.productId, param.buyerId, param.entitlementId, param.currency, param.startDate, param.endDate,  options).toPromise();
    }

    /**
     * list the raw revenue record details for the given organization, partner, product, entitlement, or buyer.
     * list revenue record details
     * @param param the request object
     */
    public listRevenueRecordDetailsWithHttpInfo(param: ReportApiListRevenueRecordDetailsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListRevenueRecordDetailsResponse>> {
        return this.api.listRevenueRecordDetailsWithHttpInfo(param.orgId, param.partner, param.productId, param.buyerId, param.entitlementId, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list the raw revenue record details for the given organization, partner, product, entitlement, or buyer.
     * list revenue record details
     * @param param the request object
     */
    public listRevenueRecordDetails(param: ReportApiListRevenueRecordDetailsRequest, options?: ConfigurationOptions): Promise<ListRevenueRecordDetailsResponse> {
        return this.api.listRevenueRecordDetails(param.orgId, param.partner, param.productId, param.buyerId, param.entitlementId, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list the revenue records for the given organization, product, entitlement, or buyer. The date range spans at most 731 days.
     * list revenue records
     * @param param the request object
     */
    public listRevenueRecordsWithHttpInfo(param: ReportApiListRevenueRecordsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListRevenueRecordsResponse>> {
        return this.api.listRevenueRecordsWithHttpInfo(param.orgId, param.partner, param.productId, param.entitlementId, param.buyerId, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list the revenue records for the given organization, product, entitlement, or buyer. The date range spans at most 731 days.
     * list revenue records
     * @param param the request object
     */
    public listRevenueRecords(param: ReportApiListRevenueRecordsRequest, options?: ConfigurationOptions): Promise<ListRevenueRecordsResponse> {
        return this.api.listRevenueRecords(param.orgId, param.partner, param.productId, param.entitlementId, param.buyerId, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list the daily records of the usage metering from the cloud marketplace for the given organization, entitlement, or buyer.
     * list usage metering daily records
     * @param param the request object
     */
    public listUsageMeteringDailyRecordsWithHttpInfo(param: ReportApiListUsageMeteringDailyRecordsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListUsageMeteringDailyRecordsResponse>> {
        return this.api.listUsageMeteringDailyRecordsWithHttpInfo(param.orgId, param.partner, param.buyerId, param.entitlementId, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list the daily records of the usage metering from the cloud marketplace for the given organization, entitlement, or buyer.
     * list usage metering daily records
     * @param param the request object
     */
    public listUsageMeteringDailyRecords(param: ReportApiListUsageMeteringDailyRecordsRequest, options?: ConfigurationOptions): Promise<ListUsageMeteringDailyRecordsResponse> {
        return this.api.listUsageMeteringDailyRecords(param.orgId, param.partner, param.buyerId, param.entitlementId, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

}

import { ObservableSearchApi } from "./ObservableAPI";
import { SearchApiRequestFactory, SearchApiResponseProcessor} from "../apis/SearchApi";

export interface SearchApiListSearchableObjectsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SearchApilistSearchableObjects
     */
    orgId: string
    /**
     * Search query
     * Defaults to: undefined
     * @type string
     * @memberof SearchApilistSearchableObjects
     */
    q: string
    /**
     * Comma-separated object types (e.g. product,offer)
     * Defaults to: undefined
     * @type string
     * @memberof SearchApilistSearchableObjects
     */
    types?: string
    /**
     * Page size (default 20)
     * Defaults to: undefined
     * @type number
     * @memberof SearchApilistSearchableObjects
     */
    limit?: number
    /**
     * Cursor (offset:query base64 encoded)
     * Defaults to: undefined
     * @type string
     * @memberof SearchApilistSearchableObjects
     */
    cursor?: string
}

export class ObjectSearchApi {
    private api: ObservableSearchApi

    public constructor(configuration: Configuration, requestFactory?: SearchApiRequestFactory, responseProcessor?: SearchApiResponseProcessor) {
        this.api = new ObservableSearchApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Search across products, offers, etc. using fuzzy name + full-text match.
     * Global search
     * @param param the request object
     */
    public listSearchableObjectsWithHttpInfo(param: SearchApiListSearchableObjectsRequest, options?: ConfigurationOptions): Promise<HttpInfo<SearchResponse>> {
        return this.api.listSearchableObjectsWithHttpInfo(param.orgId, param.q, param.types, param.limit, param.cursor,  options).toPromise();
    }

    /**
     * Search across products, offers, etc. using fuzzy name + full-text match.
     * Global search
     * @param param the request object
     */
    public listSearchableObjects(param: SearchApiListSearchableObjectsRequest, options?: ConfigurationOptions): Promise<SearchResponse> {
        return this.api.listSearchableObjects(param.orgId, param.q, param.types, param.limit, param.cursor,  options).toPromise();
    }

}

import { ObservableSupportApi } from "./ObservableAPI";
import { SupportApiRequestFactory, SupportApiResponseProcessor} from "../apis/SupportApi";

export interface SupportApiCloseSupportTicketRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApicloseSupportTicket
     */
    orgId: string
    /**
     * Ticket ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApicloseSupportTicket
     */
    ticketId: string
}

export interface SupportApiCreateOrgSupportAttachmentRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApicreateOrgSupportAttachment
     */
    orgId: string
    /**
     * Must be &#x60;true&#x60;
     * Defaults to: undefined
     * @type string
     * @memberof SupportApicreateOrgSupportAttachment
     */
    inline: string
    /**
     * File to upload
     * Defaults to: undefined
     * @type HttpFile
     * @memberof SupportApicreateOrgSupportAttachment
     */
    file: HttpFile
}

export interface SupportApiCreateSupportTicketRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApicreateSupportTicket
     */
    orgId: string
    /**
     * Ticket create request
     * @type SupportTicket
     * @memberof SupportApicreateSupportTicket
     */
    body: SupportTicket
}

export interface SupportApiCreateSupportTicketAttachmentRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApicreateSupportTicketAttachment
     */
    orgId: string
    /**
     * Ticket ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApicreateSupportTicketAttachment
     */
    ticketId: string
    /**
     * File to upload
     * Defaults to: undefined
     * @type HttpFile
     * @memberof SupportApicreateSupportTicketAttachment
     */
    file: HttpFile
}

export interface SupportApiCreateSupportTicketCommentRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApicreateSupportTicketComment
     */
    orgId: string
    /**
     * Ticket ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApicreateSupportTicketComment
     */
    ticketId: string
    /**
     * Comment to add
     * @type SupportTicketComment
     * @memberof SupportApicreateSupportTicketComment
     */
    body: SupportTicketComment
}

export interface SupportApiDownloadSupportTicketAttachmentRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApidownloadSupportTicketAttachment
     */
    orgId: string
    /**
     * Ticket ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApidownloadSupportTicketAttachment
     */
    ticketId: string
    /**
     * Attachment ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApidownloadSupportTicketAttachment
     */
    attachmentId: string
    /**
     * Set to JSON to receive the signed URL in the response body. Omit for the default redirect.
     * Defaults to: undefined
     * @type string
     * @memberof SupportApidownloadSupportTicketAttachment
     */
    format?: string
}

export interface SupportApiDownloadSupportTicketFileRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApidownloadSupportTicketFile
     */
    orgId: string
    /**
     * Ticket ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApidownloadSupportTicketFile
     */
    ticketId: string
    /**
     * Attachment ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApidownloadSupportTicketFile
     */
    attachmentId: string
}

export interface SupportApiGetSupportTicketRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApigetSupportTicket
     */
    orgId: string
    /**
     * Ticket ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApigetSupportTicket
     */
    ticketId: string
}

export interface SupportApiListSupportTicketsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApilistSupportTickets
     */
    orgId: string
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof SupportApilistSupportTickets
     */
    limit?: number
    /**
     * List pagination offset, default 0
     * Defaults to: undefined
     * @type number
     * @memberof SupportApilistSupportTickets
     */
    offset?: number
}

export interface SupportApiReopenSupportTicketRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApireopenSupportTicket
     */
    orgId: string
    /**
     * Ticket ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApireopenSupportTicket
     */
    ticketId: string
}

export interface SupportApiUpdateSupportTicketRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApiupdateSupportTicket
     */
    orgId: string
    /**
     * Ticket ID
     * Defaults to: undefined
     * @type string
     * @memberof SupportApiupdateSupportTicket
     */
    ticketId: string
    /**
     * Ticket update request
     * @type UpdateSupportTicketRequest
     * @memberof SupportApiupdateSupportTicket
     */
    body: UpdateSupportTicketRequest
}

export class ObjectSupportApi {
    private api: ObservableSupportApi

    public constructor(configuration: Configuration, requestFactory?: SupportApiRequestFactory, responseProcessor?: SupportApiResponseProcessor) {
        this.api = new ObservableSupportApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Close a support ticket, setting its status to DONE. Closing a ticket that is already finished returns 400; an unknown ticket returns 404.
     * close support ticket
     * @param param the request object
     */
    public closeSupportTicketWithHttpInfo(param: SupportApiCloseSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.closeSupportTicketWithHttpInfo(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * Close a support ticket, setting its status to DONE. Closing a ticket that is already finished returns 400; an unknown ticket returns 404.
     * close support ticket
     * @param param the request object
     */
    public closeSupportTicket(param: SupportApiCloseSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.closeSupportTicket(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * Stores a file against the organization, with no ticket, for an image pasted while a ticket is still being written. Requires inline=true — there is no ticket to post a timeline comment on — and returns the URL to reference the file by, which belongs in the description the caller is about to submit. Only images can be attached: PNG, JPEG, GIF or WebP, judged by the file\'s bytes, up to 10 MiB each.
     * create a support attachment before the ticket exists
     * @param param the request object
     */
    public createOrgSupportAttachmentWithHttpInfo(param: SupportApiCreateOrgSupportAttachmentRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<SupportTicketAttachment>>> {
        return this.api.createOrgSupportAttachmentWithHttpInfo(param.orgId, param.inline, param.file,  options).toPromise();
    }

    /**
     * Stores a file against the organization, with no ticket, for an image pasted while a ticket is still being written. Requires inline=true — there is no ticket to post a timeline comment on — and returns the URL to reference the file by, which belongs in the description the caller is about to submit. Only images can be attached: PNG, JPEG, GIF or WebP, judged by the file\'s bytes, up to 10 MiB each.
     * create a support attachment before the ticket exists
     * @param param the request object
     */
    public createOrgSupportAttachment(param: SupportApiCreateOrgSupportAttachmentRequest, options?: ConfigurationOptions): Promise<Array<SupportTicketAttachment>> {
        return this.api.createOrgSupportAttachment(param.orgId, param.inline, param.file,  options).toPromise();
    }

    /**
     * Create a support ticket for the organization. name is the title and description the body. priority must be LOW, NORMAL, HIGH or URGENT; taskType, if set, must be Task (the default), Bug or Feature Request; every watcher must be an existing user ID. Any of these failing returns 400.
     * create support ticket
     * @param param the request object
     */
    public createSupportTicketWithHttpInfo(param: SupportApiCreateSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.createSupportTicketWithHttpInfo(param.orgId, param.body,  options).toPromise();
    }

    /**
     * Create a support ticket for the organization. name is the title and description the body. priority must be LOW, NORMAL, HIGH or URGENT; taskType, if set, must be Task (the default), Bug or Feature Request; every watcher must be an existing user ID. Any of these failing returns 400.
     * create support ticket
     * @param param the request object
     */
    public createSupportTicket(param: SupportApiCreateSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.createSupportTicket(param.orgId, param.body,  options).toPromise();
    }

    /**
     * Attaches up to 10 files to the ticket, each posted to its timeline, up to 10 MiB each. PNG, JPEG, GIF and WebP images are embedded in the comment; any other file, such as a PDF, CSV or Office document, is linked for download. With inline=true only images can be attached, judged by the file\'s bytes. The whole batch is checked before any file is stored.
     * create support ticket attachment
     * @param param the request object
     */
    public createSupportTicketAttachmentWithHttpInfo(param: SupportApiCreateSupportTicketAttachmentRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<SupportTicketAttachment>>> {
        return this.api.createSupportTicketAttachmentWithHttpInfo(param.orgId, param.ticketId, param.file,  options).toPromise();
    }

    /**
     * Attaches up to 10 files to the ticket, each posted to its timeline, up to 10 MiB each. PNG, JPEG, GIF and WebP images are embedded in the comment; any other file, such as a PDF, CSV or Office document, is linked for download. With inline=true only images can be attached, judged by the file\'s bytes. The whole batch is checked before any file is stored.
     * create support ticket attachment
     * @param param the request object
     */
    public createSupportTicketAttachment(param: SupportApiCreateSupportTicketAttachmentRequest, options?: ConfigurationOptions): Promise<Array<SupportTicketAttachment>> {
        return this.api.createSupportTicketAttachment(param.orgId, param.ticketId, param.file,  options).toPromise();
    }

    /**
     * Add a comment (comment_text) to a support ticket\'s timeline. Comments cannot be added to a finished ticket (400), only users can comment (API clients receive 405), and an unknown ticket returns 404.
     * create support ticket comment
     * @param param the request object
     */
    public createSupportTicketCommentWithHttpInfo(param: SupportApiCreateSupportTicketCommentRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicketComment>> {
        return this.api.createSupportTicketCommentWithHttpInfo(param.orgId, param.ticketId, param.body,  options).toPromise();
    }

    /**
     * Add a comment (comment_text) to a support ticket\'s timeline. Comments cannot be added to a finished ticket (400), only users can comment (API clients receive 405), and an unknown ticket returns 404.
     * create support ticket comment
     * @param param the request object
     */
    public createSupportTicketComment(param: SupportApiCreateSupportTicketCommentRequest, options?: ConfigurationOptions): Promise<SupportTicketComment> {
        return this.api.createSupportTicketComment(param.orgId, param.ticketId, param.body,  options).toPromise();
    }

    /**
     * Authenticated download of a support-ticket attachment. Verifies that the caller\'s org owns the ticket and that the ticket references this attachment, then redirects to a short-lived signed URL. Pass format=JSON to receive that URL in the response body, which is what a browser requires: it cannot follow this redirect, because the Authorization header makes the request preflighted and a preflighted request that is redirected to another origin fails.
     * download support ticket attachment
     * @param param the request object
     */
    public downloadSupportTicketAttachmentWithHttpInfo(param: SupportApiDownloadSupportTicketAttachmentRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicketAttachmentURL>> {
        return this.api.downloadSupportTicketAttachmentWithHttpInfo(param.orgId, param.ticketId, param.attachmentId, param.format,  options).toPromise();
    }

    /**
     * Authenticated download of a support-ticket attachment. Verifies that the caller\'s org owns the ticket and that the ticket references this attachment, then redirects to a short-lived signed URL. Pass format=JSON to receive that URL in the response body, which is what a browser requires: it cannot follow this redirect, because the Authorization header makes the request preflighted and a preflighted request that is redirected to another origin fails.
     * download support ticket attachment
     * @param param the request object
     */
    public downloadSupportTicketAttachment(param: SupportApiDownloadSupportTicketAttachmentRequest, options?: ConfigurationOptions): Promise<SupportTicketAttachmentURL> {
        return this.api.downloadSupportTicketAttachment(param.orgId, param.ticketId, param.attachmentId, param.format,  options).toPromise();
    }

    /**
     * Downloads a GitHub Release file referenced by the ticket. Requires ticket read permission.
     * Download a support-ticket file
     * @param param the request object
     */
    public downloadSupportTicketFileWithHttpInfo(param: SupportApiDownloadSupportTicketFileRequest, options?: ConfigurationOptions): Promise<HttpInfo<HttpFile>> {
        return this.api.downloadSupportTicketFileWithHttpInfo(param.orgId, param.ticketId, param.attachmentId,  options).toPromise();
    }

    /**
     * Downloads a GitHub Release file referenced by the ticket. Requires ticket read permission.
     * Download a support-ticket file
     * @param param the request object
     */
    public downloadSupportTicketFile(param: SupportApiDownloadSupportTicketFileRequest, options?: ConfigurationOptions): Promise<HttpFile> {
        return this.api.downloadSupportTicketFile(param.orgId, param.ticketId, param.attachmentId,  options).toPromise();
    }

    /**
     * Get a support ticket with its description and comment timeline. Returns 404 when the organization has no such ticket.
     * get support ticket
     * @param param the request object
     */
    public getSupportTicketWithHttpInfo(param: SupportApiGetSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.getSupportTicketWithHttpInfo(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * Get a support ticket with its description and comment timeline. Returns 404 when the organization has no such ticket.
     * get support ticket
     * @param param the request object
     */
    public getSupportTicket(param: SupportApiGetSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.getSupportTicket(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * List the organization\'s support tickets, newest first. Deleted tickets are not listed. totalCount is returned only on the first page (offset 0). An invalid limit or offset returns 400.
     * list support tickets
     * @param param the request object
     */
    public listSupportTicketsWithHttpInfo(param: SupportApiListSupportTicketsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListSupportTicketsResponse>> {
        return this.api.listSupportTicketsWithHttpInfo(param.orgId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List the organization\'s support tickets, newest first. Deleted tickets are not listed. totalCount is returned only on the first page (offset 0). An invalid limit or offset returns 400.
     * list support tickets
     * @param param the request object
     */
    public listSupportTickets(param: SupportApiListSupportTicketsRequest, options?: ConfigurationOptions): Promise<ListSupportTicketsResponse> {
        return this.api.listSupportTickets(param.orgId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Reopen a finished support ticket, setting its status to OPEN. Reopening a ticket that is not finished returns 400; an unknown ticket returns 404.
     * reopen support ticket
     * @param param the request object
     */
    public reopenSupportTicketWithHttpInfo(param: SupportApiReopenSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.reopenSupportTicketWithHttpInfo(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * Reopen a finished support ticket, setting its status to OPEN. Reopening a ticket that is not finished returns 400; an unknown ticket returns 404.
     * reopen support ticket
     * @param param the request object
     */
    public reopenSupportTicket(param: SupportApiReopenSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.reopenSupportTicket(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * Update a support ticket\'s priority and watchers. priority is required and must be LOW, NORMAL, HIGH or URGENT; watchers replaces the watcher list, and each must be an existing user ID. Use CloseSupportTicket and ReopenSupportTicket to change the status. Returns 404 when the organization has no such ticket, and 409 while the ticket is being migrated.
     * update support ticket
     * @param param the request object
     */
    public updateSupportTicketWithHttpInfo(param: SupportApiUpdateSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.updateSupportTicketWithHttpInfo(param.orgId, param.ticketId, param.body,  options).toPromise();
    }

    /**
     * Update a support ticket\'s priority and watchers. priority is required and must be LOW, NORMAL, HIGH or URGENT; watchers replaces the watcher list, and each must be an existing user ID. Use CloseSupportTicket and ReopenSupportTicket to change the status. Returns 404 when the organization has no such ticket, and 409 while the ticket is being migrated.
     * update support ticket
     * @param param the request object
     */
    public updateSupportTicket(param: SupportApiUpdateSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.updateSupportTicket(param.orgId, param.ticketId, param.body,  options).toPromise();
    }

}
