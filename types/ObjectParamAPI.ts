import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions } from '../configuration'
import type { Middleware } from '../middleware';

import { AceEventBridgeEvent } from '../models/AceEventBridgeEvent';
import { AceEventBridgeEventDetail } from '../models/AceEventBridgeEventDetail';
import { AceEventEngagementInvitation } from '../models/AceEventEngagementInvitation';
import { AceEventOpportunity } from '../models/AceEventOpportunity';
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
import { ApprovalInfo } from '../models/ApprovalInfo';
import { ApprovalStatus } from '../models/ApprovalStatus';
import { AuditingEvent } from '../models/AuditingEvent';
import { AuditingEventPriority } from '../models/AuditingEventPriority';
import { AwsAccountIdentifier } from '../models/AwsAccountIdentifier';
import { AwsChannelPartner } from '../models/AwsChannelPartner';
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
import { AwsMarketplaceEventBridgeEvent } from '../models/AwsMarketplaceEventBridgeEvent';
import { AwsMarketplaceEventBridgeEventAccount } from '../models/AwsMarketplaceEventBridgeEventAccount';
import { AwsMarketplaceEventBridgeEventAgreement } from '../models/AwsMarketplaceEventBridgeEventAgreement';
import { AwsMarketplaceEventBridgeEventDetail } from '../models/AwsMarketplaceEventBridgeEventDetail';
import { AwsMarketplaceEventBridgeEventLicense } from '../models/AwsMarketplaceEventBridgeEventLicense';
import { AwsMarketplaceEventBridgeEventOffer } from '../models/AwsMarketplaceEventBridgeEventOffer';
import { AwsMarketplaceEventBridgeEventProduct } from '../models/AwsMarketplaceEventBridgeEventProduct';
import { AwsMarketplaceEventBridgeEventResaleAuthorization } from '../models/AwsMarketplaceEventBridgeEventResaleAuthorization';
import { AwsMarketplaceMeteringBatchMeterUsageInput } from '../models/AwsMarketplaceMeteringBatchMeterUsageInput';
import { AwsMarketplaceMeteringTag } from '../models/AwsMarketplaceMeteringTag';
import { AwsMarketplaceMeteringUsageAllocation } from '../models/AwsMarketplaceMeteringUsageAllocation';
import { AwsMarketplaceMeteringUsageRecord } from '../models/AwsMarketplaceMeteringUsageRecord';
import { AwsMarketplacePreExistingAgreement } from '../models/AwsMarketplacePreExistingAgreement';
import { AwsMarketplaceProductVisibility } from '../models/AwsMarketplaceProductVisibility';
import { AwsMarketplacePurchaseConstraints } from '../models/AwsMarketplacePurchaseConstraints';
import { AwsPaymentTransaction } from '../models/AwsPaymentTransaction';
import { AwsProduct } from '../models/AwsProduct';
import { AwsProductAdditionalResource } from '../models/AwsProductAdditionalResource';
import { AwsProductDeliveryOption } from '../models/AwsProductDeliveryOption';
import { AwsProductDeliveryOptionApiEndpoint } from '../models/AwsProductDeliveryOptionApiEndpoint';
import { AwsProductDeliveryOptionApiEndpointIntegrationProtocol } from '../models/AwsProductDeliveryOptionApiEndpointIntegrationProtocol';
import { AwsProductDeliveryOptionApiEndpointSchema } from '../models/AwsProductDeliveryOptionApiEndpointSchema';
import { AwsProductDescription } from '../models/AwsProductDescription';
import { AwsProductDimension } from '../models/AwsProductDimension';
import { AwsProductPromotionalResources } from '../models/AwsProductPromotionalResources';
import { AwsProductRepository } from '../models/AwsProductRepository';
import { AwsProductSignatureVerificationKey } from '../models/AwsProductSignatureVerificationKey';
import { AwsProductSupportInformation } from '../models/AwsProductSupportInformation';
import { AwsProductVersion } from '../models/AwsProductVersion';
import { AwsProductVideo } from '../models/AwsProductVideo';
import { AwsRenewalOfferType } from '../models/AwsRenewalOfferType';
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
import { AzureMarketplaceContact } from '../models/AzureMarketplaceContact';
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
import { AzureMarketplaceReseller } from '../models/AzureMarketplaceReseller';
import { AzureMarketplaceResourceLifecycleState } from '../models/AzureMarketplaceResourceLifecycleState';
import { AzureMarketplaceResourceTarget } from '../models/AzureMarketplaceResourceTarget';
import { AzureMarketplaceSaasTechnicalConfiguration } from '../models/AzureMarketplaceSaasTechnicalConfiguration';
import { AzureMarketplaceSubmission } from '../models/AzureMarketplaceSubmission';
import { AzureMarketplaceSubscription } from '../models/AzureMarketplaceSubscription';
import { AzureMarketplaceSubscriptionStatus } from '../models/AzureMarketplaceSubscriptionStatus';
import { AzureMarketplaceTerm } from '../models/AzureMarketplaceTerm';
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
import { AzureProductVariantTrial } from '../models/AzureProductVariantTrial';
import { AzureTerm } from '../models/AzureTerm';
import { AzureTypeValue } from '../models/AzureTypeValue';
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
import { BillingWallet } from '../models/BillingWallet';
import { BillingWalletInfo } from '../models/BillingWalletInfo';
import { BillingWalletStatus } from '../models/BillingWalletStatus';
import { BillingWalletType } from '../models/BillingWalletType';
import { BuyerInfo } from '../models/BuyerInfo';
import { CancellationSchedule } from '../models/CancellationSchedule';
import { CancellationScheduleType } from '../models/CancellationScheduleType';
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
import { CommitDimension } from '../models/CommitDimension';
import { CommitDimensionType } from '../models/CommitDimensionType';
import { CommitRevenueDetail } from '../models/CommitRevenueDetail';
import { Company } from '../models/Company';
import { CompanyContact } from '../models/CompanyContact';
import { CompanyContactInfo } from '../models/CompanyContactInfo';
import { CompanyInfo } from '../models/CompanyInfo';
import { CompanyMetaInfo } from '../models/CompanyMetaInfo';
import { Contact } from '../models/Contact';
import { CreateBuyerParams } from '../models/CreateBuyerParams';
import { CreateEntitlementParams } from '../models/CreateEntitlementParams';
import { CreateUsageRecordGroupParams } from '../models/CreateUsageRecordGroupParams';
import { DatabaseSqlNullTime } from '../models/DatabaseSqlNullTime';
import { DivideEntitlementCommitParams } from '../models/DivideEntitlementCommitParams';
import { EnrichmentDataStatus } from '../models/EnrichmentDataStatus';
import { EntitlementInfo } from '../models/EntitlementInfo';
import { EntitlementStatus } from '../models/EntitlementStatus';
import { EntitlementTermInfo } from '../models/EntitlementTermInfo';
import { EntitlementTermType } from '../models/EntitlementTermType';
import { EntityType } from '../models/EntityType';
import { ErrorCode } from '../models/ErrorCode';
import { ErrorResponse } from '../models/ErrorResponse';
import { EulaType } from '../models/EulaType';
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
import { GcpMarketplaceResellerPrivateOfferPlanReusePolicy } from '../models/GcpMarketplaceResellerPrivateOfferPlanReusePolicy';
import { GcpMarketplaceResellerPrivateOfferPlanState } from '../models/GcpMarketplaceResellerPrivateOfferPlanState';
import { GcpMarketplaceResellerPrivateOfferPlanStateTransition } from '../models/GcpMarketplaceResellerPrivateOfferPlanStateTransition';
import { GcpMarketplaceResellerPrivateOfferPlanStateType } from '../models/GcpMarketplaceResellerPrivateOfferPlanStateType';
import { GcpMarketplaceRevenueShareChange } from '../models/GcpMarketplaceRevenueShareChange';
import { GcpMarketplaceRevenueShareType } from '../models/GcpMarketplaceRevenueShareType';
import { GcpMarketplaceRevenueShareValue } from '../models/GcpMarketplaceRevenueShareValue';
import { GcpMarketplaceStartPolicy } from '../models/GcpMarketplaceStartPolicy';
import { GcpMarketplaceUnstructuredDocument } from '../models/GcpMarketplaceUnstructuredDocument';
import { GcpMarketplaceUsagePlanPriceModel } from '../models/GcpMarketplaceUsagePlanPriceModel';
import { GcpMarketplaceUserAccount } from '../models/GcpMarketplaceUserAccount';
import { GcpMarketplaceUserAccountApproval } from '../models/GcpMarketplaceUserAccountApproval';
import { GcpMarketplaceUserAccountApprovalState } from '../models/GcpMarketplaceUserAccountApprovalState';
import { GcpMarketplaceUserAccountState } from '../models/GcpMarketplaceUserAccountState';
import { GcpPeriodDuration } from '../models/GcpPeriodDuration';
import { GcpPeriodDurationUnit } from '../models/GcpPeriodDurationUnit';
import { GcpPriceModelDiscountTemplate } from '../models/GcpPriceModelDiscountTemplate';
import { GcpPriceTier } from '../models/GcpPriceTier';
import { GcpPriceValue } from '../models/GcpPriceValue';
import { GcpUserInfo } from '../models/GcpUserInfo';
import { GetRevenueReportParams } from '../models/GetRevenueReportParams';
import { GithubComAlibabacloudGoMarket20151101V3ClientPushMeteringDataRequest } from '../models/GithubComAlibabacloudGoMarket20151101V3ClientPushMeteringDataRequest';
import { GithubComAlibabacloudGoMarket20151101V3ClientPushMeteringDataResponseBody } from '../models/GithubComAlibabacloudGoMarket20151101V3ClientPushMeteringDataResponseBody';
import { GithubComAlibabacloudGoMarketplaceintl20221230ClientPushMeteringDataRequest } from '../models/GithubComAlibabacloudGoMarketplaceintl20221230ClientPushMeteringDataRequest';
import { GithubComAlibabacloudGoMarketplaceintl20221230ClientPushMeteringDataResponseBody } from '../models/GithubComAlibabacloudGoMarketplaceintl20221230ClientPushMeteringDataResponseBody';
import { GithubComAwsAwsSdkGoV2ServiceMarketplaceentitlementserviceTypesEntitlement } from '../models/GithubComAwsAwsSdkGoV2ServiceMarketplaceentitlementserviceTypesEntitlement';
import { GithubComAwsAwsSdkGoV2ServiceMarketplaceentitlementserviceTypesEntitlementValue } from '../models/GithubComAwsAwsSdkGoV2ServiceMarketplaceentitlementserviceTypesEntitlementValue';
import { GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringBatchMeterUsageOutput } from '../models/GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringBatchMeterUsageOutput';
import { GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesTag } from '../models/GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesTag';
import { GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesUsageAllocation } from '../models/GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesUsageAllocation';
import { GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesUsageRecord } from '../models/GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesUsageRecord';
import { GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesUsageRecordResult } from '../models/GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesUsageRecordResult';
import { GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesUsageRecordResultStatus } from '../models/GithubComAwsAwsSdkGoV2ServiceMarketplacemeteringTypesUsageRecordResultStatus';
import { GithubComSugerioMarketplaceServicePkgCrudListBaseResponseAuditingEvent } from '../models/GithubComSugerioMarketplaceServicePkgCrudListBaseResponseAuditingEvent';
import { GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmGlobalCompany } from '../models/GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmGlobalCompany';
import { GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityBuyer } from '../models/GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityBuyer';
import { GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityContact } from '../models/GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityContact';
import { GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmMarketplaceListing } from '../models/GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmMarketplaceListing';
import { GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmProduct } from '../models/GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmProduct';
import { GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmWorkloadEntitlement } from '../models/GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmWorkloadEntitlement';
import { GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmWorkloadOffer } from '../models/GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmWorkloadOffer';
import { GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibBillingAwsBillingEvent } from '../models/GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibBillingAwsBillingEvent';
import { GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibBillingAzureCmaRevenue } from '../models/GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibBillingAzureCmaRevenue';
import { GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibBillingGcpChargeUsage } from '../models/GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibBillingGcpChargeUsage';
import { GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibIdentityApiClient } from '../models/GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibIdentityApiClient';
import { GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibUpdateEntitlementNameParams } from '../models/GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibUpdateEntitlementNameParams';
import { GithubComSugerioMarketplaceServicePkgOrmGlobalCompany } from '../models/GithubComSugerioMarketplaceServicePkgOrmGlobalCompany';
import { GithubComSugerioMarketplaceServicePkgOrmIdentityBuyer } from '../models/GithubComSugerioMarketplaceServicePkgOrmIdentityBuyer';
import { GithubComSugerioMarketplaceServicePkgOrmIdentityContact } from '../models/GithubComSugerioMarketplaceServicePkgOrmIdentityContact';
import { GithubComSugerioMarketplaceServicePkgOrmMarketplaceListing } from '../models/GithubComSugerioMarketplaceServicePkgOrmMarketplaceListing';
import { GithubComSugerioMarketplaceServicePkgOrmNotificationMessage } from '../models/GithubComSugerioMarketplaceServicePkgOrmNotificationMessage';
import { GithubComSugerioMarketplaceServicePkgOrmNotificationmessageType } from '../models/GithubComSugerioMarketplaceServicePkgOrmNotificationmessageType';
import { GithubComSugerioMarketplaceServicePkgOrmProduct } from '../models/GithubComSugerioMarketplaceServicePkgOrmProduct';
import { GithubComSugerioMarketplaceServicePkgOrmProductProductType } from '../models/GithubComSugerioMarketplaceServicePkgOrmProductProductType';
import { GithubComSugerioMarketplaceServicePkgOrmWorkloadEntitlement } from '../models/GithubComSugerioMarketplaceServicePkgOrmWorkloadEntitlement';
import { GithubComSugerioMarketplaceServicePkgOrmWorkloadOffer } from '../models/GithubComSugerioMarketplaceServicePkgOrmWorkloadOffer';
import { GithubComSugerioMarketplaceServicePkgSearchTag } from '../models/GithubComSugerioMarketplaceServicePkgSearchTag';
import { GithubComSugerioMarketplaceServicePkgSearchTagType } from '../models/GithubComSugerioMarketplaceServicePkgSearchTagType';
import { GithubComSugerioMarketplaceServicePkgStructsMarketplaceListingInfo } from '../models/GithubComSugerioMarketplaceServicePkgStructsMarketplaceListingInfo';
import { GithubComSugerioMarketplaceServicePkgStructsOfferSubStatus } from '../models/GithubComSugerioMarketplaceServicePkgStructsOfferSubStatus';
import { GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult } from '../models/GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult';
import { GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1BatchUsageEventOkResponse } from '../models/GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1BatchUsageEventOkResponse';
import { GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageBatchEventOkMessage } from '../models/GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageBatchEventOkMessage';
import { GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageEventConflictResponse } from '../models/GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageEventConflictResponse';
import { GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageEventConflictResponseAdditionalInfo } from '../models/GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageEventConflictResponseAdditionalInfo';
import { GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageEventOkResponse } from '../models/GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageEventOkResponse';
import { GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageEventStatusEnum } from '../models/GithubComSugerioMarketplaceServiceThirdPartyAzureSdkMarketplacemeteringv1UsageEventStatusEnum';
import { GroupByInterval } from '../models/GroupByInterval';
import { IdentityBuyer } from '../models/IdentityBuyer';
import { IdentityConctactInfo } from '../models/IdentityConctactInfo';
import { IdentityContact } from '../models/IdentityContact';
import { InvoiceAddFixedFee } from '../models/InvoiceAddFixedFee';
import { InvoiceAdjustDiscountByDimension } from '../models/InvoiceAdjustDiscountByDimension';
import { InvoiceAdjustMinimumSpendByDimension } from '../models/InvoiceAdjustMinimumSpendByDimension';
import { InvoiceAdjustOverallDiscount } from '../models/InvoiceAdjustOverallDiscount';
import { InvoiceAdjustOverallMinimumSpend } from '../models/InvoiceAdjustOverallMinimumSpend';
import { LastModifiedBy } from '../models/LastModifiedBy';
import { ListNotificationEventsResponse } from '../models/ListNotificationEventsResponse';
import { ListNotificationMessagesResponse } from '../models/ListNotificationMessagesResponse';
import { ListOperationsResponse } from '../models/ListOperationsResponse';
import { ListOperationsV2Request } from '../models/ListOperationsV2Request';
import { ListRevenueRecordDetailsResponse } from '../models/ListRevenueRecordDetailsResponse';
import { ListRevenueRecordsResponse } from '../models/ListRevenueRecordsResponse';
import { ListSupportTicketsResponse } from '../models/ListSupportTicketsResponse';
import { ListUsageMeteringDailyRecordsResponse } from '../models/ListUsageMeteringDailyRecordsResponse';
import { ListUsageRecordGroupsResponse } from '../models/ListUsageRecordGroupsResponse';
import { ListUsageRecordReportsResponse } from '../models/ListUsageRecordReportsResponse';
import { MeteringDimension } from '../models/MeteringDimension';
import { MeteringUsageRecord } from '../models/MeteringUsageRecord';
import { MeteringUsageRecordGroup } from '../models/MeteringUsageRecordGroup';
import { MeteringUsageRecordGroupByKey } from '../models/MeteringUsageRecordGroupByKey';
import { MeteringUsageRecordGroupMetaInfo } from '../models/MeteringUsageRecordGroupMetaInfo';
import { MeteringUsageRecordReport } from '../models/MeteringUsageRecordReport';
import { MeteringUsageRecordReportInfo } from '../models/MeteringUsageRecordReportInfo';
import { NewUsageRecordGroup } from '../models/NewUsageRecordGroup';
import { NotificationChannel } from '../models/NotificationChannel';
import { NotificationEvent } from '../models/NotificationEvent';
import { NotificationEventAction } from '../models/NotificationEventAction';
import { NotificationEventStatus } from '../models/NotificationEventStatus';
import { NotificationMessageInfo } from '../models/NotificationMessageInfo';
import { OfferInfo } from '../models/OfferInfo';
import { OfferStatus } from '../models/OfferStatus';
import { OfferType } from '../models/OfferType';
import { Operation } from '../models/Operation';
import { OperationEventsResponse } from '../models/OperationEventsResponse';
import { OperationFilter } from '../models/OperationFilter';
import { OperationHistoryEvent } from '../models/OperationHistoryEvent';
import { OperationType } from '../models/OperationType';
import { OriginalEulaInfo } from '../models/OriginalEulaInfo';
import { Partner } from '../models/Partner';
import { PartnerService } from '../models/PartnerService';
import { PartnerUsageMeteringConfig } from '../models/PartnerUsageMeteringConfig';
import { PaymentConfig } from '../models/PaymentConfig';
import { PaymentInstallment } from '../models/PaymentInstallment';
import { PaymentScheduleType } from '../models/PaymentScheduleType';
import { PkgHandlerGetEnrichmentProgressResponse } from '../models/PkgHandlerGetEnrichmentProgressResponse';
import { PkgHandlerValidateQueryRequest } from '../models/PkgHandlerValidateQueryRequest';
import { PkgHandlerValidateQueryResponse } from '../models/PkgHandlerValidateQueryResponse';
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
import { PrivateOfferDiscountType } from '../models/PrivateOfferDiscountType';
import { ProductInfo } from '../models/ProductInfo';
import { RevenueBillingModel } from '../models/RevenueBillingModel';
import { RevenueChannel } from '../models/RevenueChannel';
import { RevenueRecord } from '../models/RevenueRecord';
import { RevenueRecordDetail } from '../models/RevenueRecordDetail';
import { RevenueRecordInfo } from '../models/RevenueRecordInfo';
import { RevenueReport } from '../models/RevenueReport';
import { RevenueReportType } from '../models/RevenueReportType';
import { SearchResponse } from '../models/SearchResponse';
import { SearchResultItem } from '../models/SearchResultItem';
import { ServiceMarketplaceServiceApiAIUsageRecord } from '../models/ServiceMarketplaceServiceApiAIUsageRecord';
import { ServiceMarketplaceServiceApiGetAIUsageResponse } from '../models/ServiceMarketplaceServiceApiGetAIUsageResponse';
import { ServiceMarketplaceServiceApiUpdateContactTagsRequest } from '../models/ServiceMarketplaceServiceApiUpdateContactTagsRequest';
import { ServicecontrolReportError } from '../models/ServicecontrolReportError';
import { ServicecontrolReportResponse } from '../models/ServicecontrolReportResponse';
import { ServicecontrolStatus } from '../models/ServicecontrolStatus';
import { SnowflakeMarketplaceBuyer } from '../models/SnowflakeMarketplaceBuyer';
import { SnowflakeMarketplaceOffer } from '../models/SnowflakeMarketplaceOffer';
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
import { SupportTicket } from '../models/SupportTicket';
import { SupportTicketAttachment } from '../models/SupportTicketAttachment';
import { SupportTicketComment } from '../models/SupportTicketComment';
import { SupportTicketCommentDetail } from '../models/SupportTicketCommentDetail';
import { SupportTicketFrame } from '../models/SupportTicketFrame';
import { SupportTicketImage } from '../models/SupportTicketImage';
import { SupportTicketPriority } from '../models/SupportTicketPriority';
import { SupportTicketStatus } from '../models/SupportTicketStatus';
import { SupportTicketTaskType } from '../models/SupportTicketTaskType';
import { SupportTicketUser } from '../models/SupportTicketUser';
import { TemporalWorkflowAttr } from '../models/TemporalWorkflowAttr';
import { TimeUnit } from '../models/TimeUnit';
import { TrackEvent } from '../models/TrackEvent';
import { TrackEventActionType } from '../models/TrackEventActionType';
import { TrialConfig } from '../models/TrialConfig';
import { TriggerOnDemandEnrichmentResponse } from '../models/TriggerOnDemandEnrichmentResponse';
import { UniqueCountAggregationResult } from '../models/UniqueCountAggregationResult';
import { UpdateBillableMetricParams } from '../models/UpdateBillableMetricParams';
import { UpdateBuyerParams } from '../models/UpdateBuyerParams';
import { UpdateEntitlementPriceModelParams } from '../models/UpdateEntitlementPriceModelParams';
import { UpdateInvoiceInfoRequest } from '../models/UpdateInvoiceInfoRequest';
import { UpdateProductParams } from '../models/UpdateProductParams';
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
     * Get AI usage data
     * @param param the request object
     */
    public getAIUsageWithHttpInfo(param: AIUsageApiGetAIUsageRequest, options?: ConfigurationOptions): Promise<HttpInfo<ServiceMarketplaceServiceApiGetAIUsageResponse>> {
        return this.api.getAIUsageWithHttpInfo(param.orgId, param.startTime, param.endTime, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Returns AI token usage records for the specified time range (max 90 days). Records are hourly aggregates that can be further grouped by the client. Supports pagination via limit and offset parameters.
     * Get AI usage data
     * @param param the request object
     */
    public getAIUsage(param: AIUsageApiGetAIUsageRequest, options?: ConfigurationOptions): Promise<ServiceMarketplaceServiceApiGetAIUsageResponse> {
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
    public getApiClientWithHttpInfo(param: APIApiGetApiClientRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibIdentityApiClient>> {
        return this.api.getApiClientWithHttpInfo(param.orgId, param.apiClientId,  options).toPromise();
    }

    /**
     * Get the API client by ID.
     * get api client
     * @param param the request object
     */
    public getApiClient(param: APIApiGetApiClientRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibIdentityApiClient> {
        return this.api.getApiClient(param.orgId, param.apiClientId,  options).toPromise();
    }

    /**
     * List all API clients in the given organization.
     * list api clients
     * @param param the request object
     */
    public listApiClientsWithHttpInfo(param: APIApiListApiClientsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibIdentityApiClient>>> {
        return this.api.listApiClientsWithHttpInfo(param.orgId,  options).toPromise();
    }

    /**
     * List all API clients in the given organization.
     * list api clients
     * @param param the request object
     */
    public listApiClients(param: APIApiListApiClientsRequest, options?: ConfigurationOptions): Promise<Array<GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibIdentityApiClient>> {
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
     * Number of items per page (default: 20, max: 1000)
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
     * Query auditing events with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query auditing events
     * @param param the request object
     */
    public queryAuditingEventsWithHttpInfo(param: AuditingApiQueryAuditingEventsRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseAuditingEvent>> {
        return this.api.queryAuditingEventsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * Query auditing events with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query auditing events
     * @param param the request object
     */
    public queryAuditingEvents(param: AuditingApiQueryAuditingEventsRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseAuditingEvent> {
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
     * Optional, filter by invoice status as filter, if not provided, all status invoices are returned
     * Defaults to: undefined
     * @type &#39;DRAFT&#39; | &#39;FINALIZED&#39; | &#39;CANCELED&#39; | &#39;DELETED&#39; | &#39;&#39;
     * @memberof BillingApilistInvoices
     */
    status?: 'DRAFT' | 'FINALIZED' | 'CANCELED' | 'DELETED' | ''
    /**
     * List pagination size, default 1000, max value is 1000
     * Defaults to: undefined
     * @type number
     * @memberof BillingApilistInvoices
     */
    limit?: number
    /**
     * List pagination offset, default 0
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
     * create refund.
     * @param param the request object
     */
    public createRefundWithHttpInfo(param: BillingApiCreateRefundRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingPaymentTransaction>> {
        return this.api.createRefundWithHttpInfo(param.orgId, param.buyerId, param.paymentTransactionId, param.amount,  options).toPromise();
    }

    /**
     * create refund on the payment transaction, support partial refunds multiple times.
     * create refund.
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
     * List invoices with pagination and filter by status (optional)
     * list invoices
     * @param param the request object
     */
    public listInvoicesWithHttpInfo(param: BillingApiListInvoicesRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<BillingInvoice>>> {
        return this.api.listInvoicesWithHttpInfo(param.orgId, param.entitlementId, param.buyerId, param.status, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List invoices with pagination and filter by status (optional)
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
    public listPaymentTransactionsWithHttpInfo(param: BillingApiListPaymentTransactionsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<BillingPaymentTransaction>>> {
        return this.api.listPaymentTransactionsWithHttpInfo(param.orgId, param.buyerId, param.entitlementId, param.invoiceId, param.status, param.type, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List payment transactions with pagination and filters
     * list payment transactions
     * @param param the request object
     */
    public listPaymentTransactions(param: BillingApiListPaymentTransactionsRequest, options?: ConfigurationOptions): Promise<Array<BillingPaymentTransaction>> {
        return this.api.listPaymentTransactions(param.orgId, param.buyerId, param.entitlementId, param.invoiceId, param.status, param.type, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list refunds of the payment transactions.
     * list refunds.
     * @param param the request object
     */
    public listRefundOfPaymentTransactionWithHttpInfo(param: BillingApiListRefundOfPaymentTransactionRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<BillingPaymentTransaction>>> {
        return this.api.listRefundOfPaymentTransactionWithHttpInfo(param.orgId, param.buyerId, param.paymentTransactionId,  options).toPromise();
    }

    /**
     * list refunds of the payment transactions.
     * list refunds.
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
     * Update a draft invoice. Only DueDate, OverallDiscount, and Memo can be updated.
     * update invoice info
     * @param param the request object
     */
    public updateInvoiceInfoWithHttpInfo(param: BillingApiUpdateInvoiceInfoRequest, options?: ConfigurationOptions): Promise<HttpInfo<BillingInvoiceInfo>> {
        return this.api.updateInvoiceInfoWithHttpInfo(param.orgId, param.invoiceId, param.data,  options).toPromise();
    }

    /**
     * Update a draft invoice. Only DueDate, OverallDiscount, and Memo can be updated.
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
     * Number of items per page (default 20, max 1000)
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
     * create a new buyer for Stripe or Adyen under the given organization.
     * create buyer
     * @param param the request object
     */
    public createBuyerWithHttpInfo(param: BuyerApiCreateBuyerRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityBuyer>> {
        return this.api.createBuyerWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * create a new buyer for Stripe or Adyen under the given organization.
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
        return this.api.createCreditWalletWithHttpInfo(param.orgId, param.buyerId,  options).toPromise();
    }

    /**
     * create a new credit wallet for the buyer.
     * create credit wallet
     * @param param the request object
     */
    public createCreditWallet(param: BuyerApiCreateCreditWalletRequest, options?: ConfigurationOptions): Promise<BillingWallet> {
        return this.api.createCreditWallet(param.orgId, param.buyerId,  options).toPromise();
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
     * list buyers by the given organization with pagination and optional filters.
     * list buyers
     * @param param the request object
     */
    public listBuyersWithHttpInfo(param: BuyerApiListBuyersRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<IdentityBuyer>>> {
        return this.api.listBuyersWithHttpInfo(param.orgId, param.partner, param.emailDomain, param.awsAccountId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list buyers by the given organization with pagination and optional filters.
     * list buyers
     * @param param the request object
     */
    public listBuyers(param: BuyerApiListBuyersRequest, options?: ConfigurationOptions): Promise<Array<IdentityBuyer>> {
        return this.api.listBuyers(param.orgId, param.partner, param.emailDomain, param.awsAccountId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Query buyers with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query buyers
     * @param param the request object
     */
    public queryBuyersWithHttpInfo(param: BuyerApiQueryBuyersRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityBuyer>> {
        return this.api.queryBuyersWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * Query buyers with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query buyers
     * @param param the request object
     */
    public queryBuyers(param: BuyerApiQueryBuyersRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityBuyer> {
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
        return this.api.updateCreditWalletWithHttpInfo(param.orgId, param.buyerId, param.walletId,  options).toPromise();
    }

    /**
     * update startTime or expireTime of the wallet.
     * update credit wallet
     * @param param the request object
     */
    public updateCreditWallet(param: BuyerApiUpdateCreditWalletRequest, options?: ConfigurationOptions): Promise<BillingWallet> {
        return this.api.updateCreditWallet(param.orgId, param.buyerId, param.walletId,  options).toPromise();
    }

}

import { ObservableCRMEnrichmentApi } from "./ObservableAPI";
import { CRMEnrichmentApiRequestFactory, CRMEnrichmentApiResponseProcessor} from "../apis/CRMEnrichmentApi";

export interface CRMEnrichmentApiOrgOrgIdCrmEnrichmentOnDemandPostRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdCrmEnrichmentOnDemandPost
     */
    orgId: string
    /**
     * Company domain (e.g., acme.com)
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdCrmEnrichmentOnDemandPost
     */
    companyDomain: string
    /**
     * CRM record ID
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdCrmEnrichmentOnDemandPost
     */
    crmRecordId: string
    /**
     * CRM record type (e.g., Opportunity, deals)
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdCrmEnrichmentOnDemandPost
     */
    crmRecordType: string
    /**
     * Company name (fallback if domain lookup fails)
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdCrmEnrichmentOnDemandPost
     */
    companyName?: string
}

export interface CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentProgressGetRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdIntegrationPartnerServiceEnrichmentProgressGet
     */
    orgId: string
    /**
     * Partner (SALESFORCE or HUBSPOT)
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdIntegrationPartnerServiceEnrichmentProgressGet
     */
    partner: string
    /**
     * Service (CRM)
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdIntegrationPartnerServiceEnrichmentProgressGet
     */
    service: string
    /**
     * Record type (e.g., Opportunity, Account, deals, companies)
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdIntegrationPartnerServiceEnrichmentProgressGet
     */
    recordType: string
}

export interface CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPostRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost
     */
    orgId: string
    /**
     * Partner (SALESFORCE or HUBSPOT)
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost
     */
    partner: string
    /**
     * Service (CRM)
     * Defaults to: undefined
     * @type string
     * @memberof CRMEnrichmentApiorgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost
     */
    service: string
    /**
     * Query validation request
     * @type PkgHandlerValidateQueryRequest
     * @memberof CRMEnrichmentApiorgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost
     */
    request: PkgHandlerValidateQueryRequest
}

export class ObjectCRMEnrichmentApi {
    private api: ObservableCRMEnrichmentApi

    public constructor(configuration: Configuration, requestFactory?: CRMEnrichmentApiRequestFactory, responseProcessor?: CRMEnrichmentApiResponseProcessor) {
        this.api = new ObservableCRMEnrichmentApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Enriches a single CRM record with intelligence data when viewing the record in browser extension
     * Trigger on-demand CRM record enrichment
     * @param param the request object
     */
    public orgOrgIdCrmEnrichmentOnDemandPostWithHttpInfo(param: CRMEnrichmentApiOrgOrgIdCrmEnrichmentOnDemandPostRequest, options?: ConfigurationOptions): Promise<HttpInfo<TriggerOnDemandEnrichmentResponse>> {
        return this.api.orgOrgIdCrmEnrichmentOnDemandPostWithHttpInfo(param.orgId, param.companyDomain, param.crmRecordId, param.crmRecordType, param.companyName,  options).toPromise();
    }

    /**
     * Enriches a single CRM record with intelligence data when viewing the record in browser extension
     * Trigger on-demand CRM record enrichment
     * @param param the request object
     */
    public orgOrgIdCrmEnrichmentOnDemandPost(param: CRMEnrichmentApiOrgOrgIdCrmEnrichmentOnDemandPostRequest, options?: ConfigurationOptions): Promise<TriggerOnDemandEnrichmentResponse> {
        return this.api.orgOrgIdCrmEnrichmentOnDemandPost(param.orgId, param.companyDomain, param.crmRecordId, param.crmRecordType, param.companyName,  options).toPromise();
    }

    /**
     * Returns the progress of enrichment for a specific CRM record type, including cycle status and record counts
     * Get CRM enrichment progress
     * @param param the request object
     */
    public orgOrgIdIntegrationPartnerServiceEnrichmentProgressGetWithHttpInfo(param: CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentProgressGetRequest, options?: ConfigurationOptions): Promise<HttpInfo<PkgHandlerGetEnrichmentProgressResponse>> {
        return this.api.orgOrgIdIntegrationPartnerServiceEnrichmentProgressGetWithHttpInfo(param.orgId, param.partner, param.service, param.recordType,  options).toPromise();
    }

    /**
     * Returns the progress of enrichment for a specific CRM record type, including cycle status and record counts
     * Get CRM enrichment progress
     * @param param the request object
     */
    public orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet(param: CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentProgressGetRequest, options?: ConfigurationOptions): Promise<PkgHandlerGetEnrichmentProgressResponse> {
        return this.api.orgOrgIdIntegrationPartnerServiceEnrichmentProgressGet(param.orgId, param.partner, param.service, param.recordType,  options).toPromise();
    }

    /**
     * Validates a SOQL query (Salesforce) or Search API query (HubSpot) by executing it and returning record count
     * Validate CRM query
     * @param param the request object
     */
    public orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPostWithHttpInfo(param: CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPostRequest, options?: ConfigurationOptions): Promise<HttpInfo<PkgHandlerValidateQueryResponse>> {
        return this.api.orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPostWithHttpInfo(param.orgId, param.partner, param.service, param.request,  options).toPromise();
    }

    /**
     * Validates a SOQL query (Salesforce) or Search API query (HubSpot) by executing it and returning record count
     * Validate CRM query
     * @param param the request object
     */
    public orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost(param: CRMEnrichmentApiOrgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPostRequest, options?: ConfigurationOptions): Promise<PkgHandlerValidateQueryResponse> {
        return this.api.orgOrgIdIntegrationPartnerServiceEnrichmentValidateQueryPost(param.orgId, param.partner, param.service, param.request,  options).toPromise();
    }

}

import { ObservableCatalogApi } from "./ObservableAPI";
import { CatalogApiRequestFactory, CatalogApiResponseProcessor} from "../apis/CatalogApi";

export interface CatalogApiGetVendorDetailsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CatalogApigetVendorDetails
     */
    orgId: string
    /**
     * Vendor ID
     * Defaults to: undefined
     * @type string
     * @memberof CatalogApigetVendorDetails
     */
    vendorId: string
}

export interface CatalogApiListVendorsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CatalogApilistVendors
     */
    orgId: string
    /**
     * Number of items per page (default 20, max 1000)
     * Defaults to: undefined
     * @type number
     * @memberof CatalogApilistVendors
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof CatalogApilistVendors
     */
    pageNumber?: number
    /**
     * LISP-style filter expression (e.g., \&#39;(and (&#x3D; is_vendor true) (ilike name \\
     * Defaults to: undefined
     * @type string
     * @memberof CatalogApilistVendors
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;name:asc\&#39; or \&#39;-name\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof CatalogApilistVendors
     */
    s?: string
}

export class ObjectCatalogApi {
    private api: ObservableCatalogApi

    public constructor(configuration: Configuration, requestFactory?: CatalogApiRequestFactory, responseProcessor?: CatalogApiResponseProcessor) {
        this.api = new ObservableCatalogApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Get detailed information about a specific vendor by ID.
     * get vendor details
     * @param param the request object
     */
    public getVendorDetailsWithHttpInfo(param: CatalogApiGetVendorDetailsRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgOrmGlobalCompany>> {
        return this.api.getVendorDetailsWithHttpInfo(param.orgId, param.vendorId,  options).toPromise();
    }

    /**
     * Get detailed information about a specific vendor by ID.
     * get vendor details
     * @param param the request object
     */
    public getVendorDetails(param: CatalogApiGetVendorDetailsRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgOrmGlobalCompany> {
        return this.api.getVendorDetails(param.orgId, param.vendorId,  options).toPromise();
    }

    /**
     * List vendors with advanced filtering, sorting, and pagination using CRUD query language. Returns vendors that have is_vendor=true. Supports complex filters, sorting by multiple fields, and pagination.
     * list vendors
     * @param param the request object
     */
    public listVendorsWithHttpInfo(param: CatalogApiListVendorsRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmGlobalCompany>> {
        return this.api.listVendorsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * List vendors with advanced filtering, sorting, and pagination using CRUD query language. Returns vendors that have is_vendor=true. Supports complex filters, sorting by multiple fields, and pagination.
     * list vendors
     * @param param the request object
     */
    public listVendors(param: CatalogApiListVendorsRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmGlobalCompany> {
        return this.api.listVendors(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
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
     * the keyword string to search contacts by name or email (uses ORM for better performance)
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
     * Number of items per page (default 20, max 1000)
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
     * LISP-style filter expression (e.g., \&#39;(&#x3D; name \\
     * Defaults to: undefined
     * @type string
     * @memberof ContactApiqueryContacts
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;creation_time:desc,name:asc\&#39; or \&#39;-creation_time,name\&#39;)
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
     * @type ServiceMarketplaceServiceApiUpdateContactTagsRequest
     * @memberof ContactApiupdateContactTags
     */
    data: ServiceMarketplaceServiceApiUpdateContactTagsRequest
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
     * add contact to offer by the given organization, offer id and contact id.
     * add contact to offer
     * @param param the request object
     */
    public addContactToOfferWithHttpInfo(param: ContactApiAddContactToOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.addContactToOfferWithHttpInfo(param.orgId, param.contactId, param.offerId,  options).toPromise();
    }

    /**
     * add contact to offer by the given organization, offer id and contact id.
     * add contact to offer
     * @param param the request object
     */
    public addContactToOffer(param: ContactApiAddContactToOfferRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.addContactToOffer(param.orgId, param.contactId, param.offerId,  options).toPromise();
    }

    /**
     * Create multiple contacts under the given organization. If an email address already exists, return the existing contact.
     * batch create contacts
     * @param param the request object
     */
    public batchCreateContactsWithHttpInfo(param: ContactApiBatchCreateContactsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<Array<IdentityContact>>>> {
        return this.api.batchCreateContactsWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create multiple contacts under the given organization. If an email address already exists, return the existing contact.
     * batch create contacts
     * @param param the request object
     */
    public batchCreateContacts(param: ContactApiBatchCreateContactsRequest, options?: ConfigurationOptions): Promise<Array<Array<IdentityContact>>> {
        return this.api.batchCreateContacts(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a contact under the given organization. If the email address already exists, return the existing contact.
     * create contact
     * @param param the request object
     */
    public createContactWithHttpInfo(param: ContactApiCreateContactRequest, options?: ConfigurationOptions): Promise<HttpInfo<IdentityContact>> {
        return this.api.createContactWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a contact under the given organization. If the email address already exists, return the existing contact.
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
     * List all contacts under the given organization. If contactIds parameter is provided, return only those specific contacts.
     * list contacts
     * @param param the request object
     */
    public listContactsWithHttpInfo(param: ContactApiListContactsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<IdentityContact>>> {
        return this.api.listContactsWithHttpInfo(param.orgId, param.contactIds, param.emailDomain, param.keyword, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List all contacts under the given organization. If contactIds parameter is provided, return only those specific contacts.
     * list contacts
     * @param param the request object
     */
    public listContacts(param: ContactApiListContactsRequest, options?: ConfigurationOptions): Promise<Array<IdentityContact>> {
        return this.api.listContacts(param.orgId, param.contactIds, param.emailDomain, param.keyword, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Query contacts with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query contacts
     * @param param the request object
     */
    public queryContactsWithHttpInfo(param: ContactApiQueryContactsRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityContact>> {
        return this.api.queryContactsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * Query contacts with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query contacts
     * @param param the request object
     */
    public queryContacts(param: ContactApiQueryContactsRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmIdentityContact> {
        return this.api.queryContacts(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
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

export interface CosellApiOrgOrgIdCosellPartnerAWSSearchPartnerPostRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiorgOrgIdCosellPartnerAWSSearchPartnerPost
     */
    orgId: string
    /**
     * Search query (partner name)
     * Defaults to: undefined
     * @type string
     * @memberof CosellApiorgOrgIdCosellPartnerAWSSearchPartnerPost
     */
    query: string
    /**
     * Maximum results (default 20, max 100)
     * Defaults to: undefined
     * @type number
     * @memberof CosellApiorgOrgIdCosellPartnerAWSSearchPartnerPost
     */
    limit?: number
}

export class ObjectCosellApi {
    private api: ObservableCosellApi

    public constructor(configuration: Configuration, requestFactory?: CosellApiRequestFactory, responseProcessor?: CosellApiResponseProcessor) {
        this.api = new ObservableCosellApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Search for connected partners by name for AWS co-sell
     * Search partner connections
     * @param param the request object
     */
    public orgOrgIdCosellPartnerAWSSearchPartnerPostWithHttpInfo(param: CosellApiOrgOrgIdCosellPartnerAWSSearchPartnerPostRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult>>> {
        return this.api.orgOrgIdCosellPartnerAWSSearchPartnerPostWithHttpInfo(param.orgId, param.query, param.limit,  options).toPromise();
    }

    /**
     * Search for connected partners by name for AWS co-sell
     * Search partner connections
     * @param param the request object
     */
    public orgOrgIdCosellPartnerAWSSearchPartnerPost(param: CosellApiOrgOrgIdCosellPartnerAWSSearchPartnerPostRequest, options?: ConfigurationOptions): Promise<Array<GithubComSugerioMarketplaceServicePkgStructsPartnerConnectionSearchResult>> {
        return this.api.orgOrgIdCosellPartnerAWSSearchPartnerPost(param.orgId, param.query, param.limit,  options).toPromise();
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

export interface EntitlementApiQueryEntitlementsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof EntitlementApiqueryEntitlements
     */
    orgId: string
    /**
     * Number of items per page (default 20, max 1000)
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
     * @type GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibUpdateEntitlementNameParams
     * @memberof EntitlementApiupdateEntitlementName
     */
    data: GithubComSugerioMarketplaceServicePkgLegacyRdsDbLibUpdateEntitlementNameParams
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

export class ObjectEntitlementApi {
    private api: ObservableEntitlementApi

    public constructor(configuration: Configuration, requestFactory?: EntitlementApiRequestFactory, responseProcessor?: EntitlementApiResponseProcessor) {
        this.api = new ObservableEntitlementApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Add the credit amount to the given Entitlement. The credit amount is accumulated & saved in the current Entitlement Term of the gvien Entitlement.
     * add entitlement credit
     * @param param the request object
     */
    public addEntitlementCreditWithHttpInfo(param: EntitlementApiAddEntitlementCreditRequest, options?: ConfigurationOptions): Promise<HttpInfo<AddEntitlementCreditResponse>> {
        return this.api.addEntitlementCreditWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Add the credit amount to the given Entitlement. The credit amount is accumulated & saved in the current Entitlement Term of the gvien Entitlement.
     * add entitlement credit
     * @param param the request object
     */
    public addEntitlementCredit(param: EntitlementApiAddEntitlementCreditRequest, options?: ConfigurationOptions): Promise<AddEntitlementCreditResponse> {
        return this.api.addEntitlementCredit(param.orgId, param.entitlementId, param.data,  options).toPromise();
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
     * Cancel the active subscription in Azure Marketplace.
     * cancel entitlement
     * @param param the request object
     */
    public cancelEntitlementWithHttpInfo(param: EntitlementApiCancelEntitlementRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.cancelEntitlementWithHttpInfo(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Cancel the active subscription in Azure Marketplace.
     * cancel entitlement
     * @param param the request object
     */
    public cancelEntitlement(param: EntitlementApiCancelEntitlementRequest, options?: ConfigurationOptions): Promise<WorkloadEntitlement> {
        return this.api.cancelEntitlement(param.orgId, param.entitlementId,  options).toPromise();
    }

    /**
     * Create an new entitlement for the given buyer & offer. Only applicable to non cloud billing partners.
     * create entitlement
     * @param param the request object
     */
    public createEntitlementWithHttpInfo(param: EntitlementApiCreateEntitlementRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadEntitlement>> {
        return this.api.createEntitlementWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create an new entitlement for the given buyer & offer. Only applicable to non cloud billing partners.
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
     * List entitlements under the given organization with pagination and optional filters.
     * list entitlements
     * @param param the request object
     */
    public listEntitlementsWithHttpInfo(param: EntitlementApiListEntitlementsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<WorkloadEntitlement>>> {
        return this.api.listEntitlementsWithHttpInfo(param.orgId, param.partner, param.productId, param.offerId, param.buyerId, param.externalId, param.awsAccountId, param.hubspotDealId, param.salesforceOpportunityId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List entitlements under the given organization with pagination and optional filters.
     * list entitlements
     * @param param the request object
     */
    public listEntitlements(param: EntitlementApiListEntitlementsRequest, options?: ConfigurationOptions): Promise<Array<WorkloadEntitlement>> {
        return this.api.listEntitlements(param.orgId, param.partner, param.productId, param.offerId, param.buyerId, param.externalId, param.awsAccountId, param.hubspotDealId, param.salesforceOpportunityId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Query entitlements with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query entitlements
     * @param param the request object
     */
    public queryEntitlementsWithHttpInfo(param: EntitlementApiQueryEntitlementsRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmWorkloadEntitlement>> {
        return this.api.queryEntitlementsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * Query entitlements with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query entitlements
     * @param param the request object
     */
    public queryEntitlements(param: EntitlementApiQueryEntitlementsRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmWorkloadEntitlement> {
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
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;ALIBABA&#39; | &#39;STRIPE&#39; | &#39;AWS_CHINA&#39;
     * @memberof MeteringApiaggregateUsageRecordGroups
     */
    partner: 'AWS' | 'AZURE' | 'GCP' | 'ALIBABA' | 'STRIPE' | 'AWS_CHINA'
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
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39; | &#39;ALIBABA&#39; | &#39;STRIPE&#39; | &#39;AWS_CHINA&#39;
     * @memberof MeteringApiaggregateUsageRecordReports
     */
    partner: 'AWS' | 'AZURE' | 'GCP' | 'ALIBABA' | 'STRIPE' | 'AWS_CHINA'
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
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39;
     * @memberof MeteringApilistUsageRecordGroups
     */
    partner?: 'AWS' | 'AZURE' | 'GCP'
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
     * @type &#39;CREATED&#39; | &#39;DELETED&#39; | &#39;INVALID&#39; | &#39;REPORTED&#39; | &#39;REPORT_PENDING&#39; | &#39;REPORT_FAILED&#39;
     * @memberof MeteringApilistUsageRecordGroups
     */
    status?: 'CREATED' | 'DELETED' | 'INVALID' | 'REPORTED' | 'REPORT_PENDING' | 'REPORT_FAILED'
    /**
     * The source of the usage record group, default no filter by source if not provided
     * Defaults to: undefined
     * @type &#39;&#39; | &#39;API&#39; | &#39;INTERNAL&#39; | &#39;LAGO&#39; | &#39;METRONOME&#39; | &#39;ORB&#39; | &#39;STRIPE&#39;
     * @memberof MeteringApilistUsageRecordGroups
     */
    source?: '' | 'API' | 'INTERNAL' | 'LAGO' | 'METRONOME' | 'ORB' | 'STRIPE'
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
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39;
     * @memberof MeteringApilistUsageRecordReports
     */
    partner?: 'AWS' | 'AZURE' | 'GCP'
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
        return this.api.listUsageRecordGroupsWithHttpInfo(param.orgId, param.partner, param.buyerId, param.entitlementId, param.status, param.source, param.metaInfo, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List UsageRecordGroups by the given organization, partner, product, entitlement or buyer. Only provide one or none of the optional query parameters: partner, productId, entitlementId & buyerId .
     * list usageRecordGroups
     * @param param the request object
     */
    public listUsageRecordGroups(param: MeteringApiListUsageRecordGroupsRequest, options?: ConfigurationOptions): Promise<ListUsageRecordGroupsResponse> {
        return this.api.listUsageRecordGroups(param.orgId, param.partner, param.buyerId, param.entitlementId, param.status, param.source, param.metaInfo, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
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
     * It is recommended to provide the ID in the request body CreateUsageRecordGroupParams, so the report can be deduplicated. All duplicate report will return error code 409.
     * report usageRecordGroup
     * @param param the request object
     */
    public reportUsageRecordGroupWithHttpInfo(param: MeteringApiReportUsageRecordGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<MeteringUsageRecordGroup>> {
        return this.api.reportUsageRecordGroupWithHttpInfo(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * It is recommended to provide the ID in the request body CreateUsageRecordGroupParams, so the report can be deduplicated. All duplicate report will return error code 409.
     * report usageRecordGroup
     * @param param the request object
     */
    public reportUsageRecordGroup(param: MeteringApiReportUsageRecordGroupRequest, options?: ConfigurationOptions): Promise<MeteringUsageRecordGroup> {
        return this.api.reportUsageRecordGroup(param.orgId, param.entitlementId, param.data,  options).toPromise();
    }

    /**
     * Retry the given UsageRecordGroup by setting from status \"REPORT_FAILED\" to \"CREATED\", and it will be ready for the next hourly report. Only usageRecordGroup with status \"REPORT_FAILED\" can be retried.
     * retry usageRecordGroup
     * @param param the request object
     */
    public retryUsageRecordGroupWithHttpInfo(param: MeteringApiRetryUsageRecordGroupRequest, options?: ConfigurationOptions): Promise<HttpInfo<MeteringUsageRecordGroup>> {
        return this.api.retryUsageRecordGroupWithHttpInfo(param.orgId, param.usageRecordGroupId, param.creationDate,  options).toPromise();
    }

    /**
     * Retry the given UsageRecordGroup by setting from status \"REPORT_FAILED\" to \"CREATED\", and it will be ready for the next hourly report. Only usageRecordGroup with status \"REPORT_FAILED\" can be retried.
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
     * Filter by priorities, empty means HIGH and CRITICAL only. Valid values are: LOW, MEDIUM, HIGH, CRITICAL. Multiple values are supported, separated by comma.
     * Defaults to: undefined
     * @type string
     * @memberof NotificationApilistNotificationEvents
     */
    priorities?: string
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

export class ObjectNotificationApi {
    private api: ObservableNotificationApi

    public constructor(configuration: Configuration, requestFactory?: NotificationApiRequestFactory, responseProcessor?: NotificationApiResponseProcessor) {
        this.api = new ObservableNotificationApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Get the notification message of the organization & notification message ID.
     * get notification message
     * @param param the request object
     */
    public getNotificationMessageWithHttpInfo(param: NotificationApiGetNotificationMessageRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgOrmNotificationMessage>> {
        return this.api.getNotificationMessageWithHttpInfo(param.orgId, param.notificationMessageId,  options).toPromise();
    }

    /**
     * Get the notification message of the organization & notification message ID.
     * get notification message
     * @param param the request object
     */
    public getNotificationMessage(param: NotificationApiGetNotificationMessageRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgOrmNotificationMessage> {
        return this.api.getNotificationMessage(param.orgId, param.notificationMessageId,  options).toPromise();
    }

    /**
     * List the notification events of the given organization with pagination and optional filters.
     * list notification events
     * @param param the request object
     */
    public listNotificationEventsWithHttpInfo(param: NotificationApiListNotificationEventsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListNotificationEventsResponse>> {
        return this.api.listNotificationEventsWithHttpInfo(param.orgId, param.startDate, param.endDate, param.limit, param.offset, param.priorities, param.message,  options).toPromise();
    }

    /**
     * List the notification events of the given organization with pagination and optional filters.
     * list notification events
     * @param param the request object
     */
    public listNotificationEvents(param: NotificationApiListNotificationEventsRequest, options?: ConfigurationOptions): Promise<ListNotificationEventsResponse> {
        return this.api.listNotificationEvents(param.orgId, param.startDate, param.endDate, param.limit, param.offset, param.priorities, param.message,  options).toPromise();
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
     * filter by contactId
     * Defaults to: undefined
     * @type string
     * @memberof OfferApilistOffers
     */
    contactId?: string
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
     * Number of items per page (default 20, max 1000)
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
        return this.api.createOfferWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a private offer under the given organization.
     * create offer
     * @param param the request object
     */
    public createOffer(param: OfferApiCreateOfferRequest, options?: ConfigurationOptions): Promise<WorkloadOffer> {
        return this.api.createOffer(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a new draft offer or update the existing draft offer. When updating draft offer, the offer.ID is required.
     * create or update draft offer
     * @param param the request object
     */
    public createOrUpdateDraftOfferWithHttpInfo(param: OfferApiCreateOrUpdateDraftOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadOffer>> {
        return this.api.createOrUpdateDraftOfferWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a new draft offer or update the existing draft offer. When updating draft offer, the offer.ID is required.
     * create or update draft offer
     * @param param the request object
     */
    public createOrUpdateDraftOffer(param: OfferApiCreateOrUpdateDraftOfferRequest, options?: ConfigurationOptions): Promise<WorkloadOffer> {
        return this.api.createOrUpdateDraftOffer(param.orgId, param.data,  options).toPromise();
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
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"EXPIRED\" or \"ACCEPTED\" is allowed to extend expiry date.
     * extend offer expiry date
     * @param param the request object
     */
    public extendPrivateOfferExpiryDateWithHttpInfo(param: OfferApiExtendPrivateOfferExpiryDateRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadOffer>> {
        return this.api.extendPrivateOfferExpiryDateWithHttpInfo(param.orgId, param.offerId, param.newExpiryDate,  options).toPromise();
    }

    /**
     * Only the offer with status = \"PENDING_ACCEPTANCE\", \"EXPIRED\" or \"ACCEPTED\" is allowed to extend expiry date.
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
     * Get the Reseller EULA file of the given offer ID.
     * get offer reseller EULA
     * @param param the request object
     */
    public getOfferResellerEulaWithHttpInfo(param: OfferApiGetOfferResellerEulaRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.getOfferResellerEulaWithHttpInfo(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * Get the Reseller EULA file of the given offer ID.
     * get offer reseller EULA
     * @param param the request object
     */
    public getOfferResellerEula(param: OfferApiGetOfferResellerEulaRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.getOfferResellerEula(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * List offers under the given organization with pagination and optional filter.
     * list offers
     * @param param the request object
     */
    public listOffersWithHttpInfo(param: OfferApiListOffersRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<WorkloadOffer>>> {
        return this.api.listOffersWithHttpInfo(param.orgId, param.status, param.partner, param.offerType, param.productId, param.buyerId, param.hubspotDealId, param.salesforceOpportunityId, param.contactId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * List offers under the given organization with pagination and optional filter.
     * list offers
     * @param param the request object
     */
    public listOffers(param: OfferApiListOffersRequest, options?: ConfigurationOptions): Promise<Array<WorkloadOffer>> {
        return this.api.listOffers(param.orgId, param.status, param.partner, param.offerType, param.productId, param.buyerId, param.hubspotDealId, param.salesforceOpportunityId, param.contactId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Query offers with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query offers
     * @param param the request object
     */
    public queryOffersWithHttpInfo(param: OfferApiQueryOffersRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmWorkloadOffer>> {
        return this.api.queryOffersWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * Query offers with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query offers
     * @param param the request object
     */
    public queryOffers(param: OfferApiQueryOffersRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmWorkloadOffer> {
        return this.api.queryOffers(param.orgId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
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
     * sync offer from its partner. Such as AWS marketplace, Azure marketplace or GCP marketplace.
     * @param param the request object
     */
    public syncOfferWithHttpInfo(param: OfferApiSyncOfferRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.syncOfferWithHttpInfo(param.orgId, param.offerId,  options).toPromise();
    }

    /**
     * sync offer from its partner. Such as AWS marketplace, Azure marketplace or GCP marketplace.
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
        return this.api.getOperationV2WithHttpInfo(param.orgId, param.operationId, param.runId, param.hasChildren,  options).toPromise();
    }

    /**
     * Get the details of a Temporal workflow operation by operation ID. Optionally include child workflow data.
     * get operation details
     * @param param the request object
     */
    public getOperationV2(param: OperationApiGetOperationV2Request, options?: ConfigurationOptions): Promise<Operation> {
        return this.api.getOperationV2(param.orgId, param.operationId, param.runId, param.hasChildren,  options).toPromise();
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
     * List or search Temporal workflow operations with flexible filter expressions.
     * list operations with filters
     * @param param the request object
     */
    public listOperationsV2WithHttpInfo(param: OperationApiListOperationsV2Request, options?: ConfigurationOptions): Promise<HttpInfo<ListOperationsResponse>> {
        return this.api.listOperationsV2WithHttpInfo(param.orgId, param.request,  options).toPromise();
    }

    /**
     * List or search Temporal workflow operations with flexible filter expressions.
     * list operations with filters
     * @param param the request object
     */
    public listOperationsV2(param: OperationApiListOperationsV2Request, options?: ConfigurationOptions): Promise<ListOperationsResponse> {
        return this.api.listOperationsV2(param.orgId, param.request,  options).toPromise();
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
     * Number of items per page (default 100, max 200)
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
     * Comma-separated fields to return (e.g., \&#39;id,name,status\&#39;). Dot notation supported.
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

export class ObjectProductApi {
    private api: ObservableProductApi

    public constructor(configuration: Configuration, requestFactory?: ProductApiRequestFactory, responseProcessor?: ProductApiResponseProcessor) {
        this.api = new ObservableProductApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new draft product or update the existing draft product. When updating draft product, the product.ID is required.
     * create or update draft product
     * @param param the request object
     */
    public createOrUpdateDraftProductWithHttpInfo(param: ProductApiCreateOrUpdateDraftProductRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadProduct>> {
        return this.api.createOrUpdateDraftProductWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * Create a new draft product or update the existing draft product. When updating draft product, the product.ID is required.
     * create or update draft product
     * @param param the request object
     */
    public createOrUpdateDraftProduct(param: ProductApiCreateOrUpdateDraftProductRequest, options?: ConfigurationOptions): Promise<WorkloadProduct> {
        return this.api.createOrUpdateDraftProduct(param.orgId, param.data,  options).toPromise();
    }

    /**
     * create a new product in the marketplace
     * create product
     * @param param the request object
     */
    public createProductWithHttpInfo(param: ProductApiCreateProductRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkloadProduct>> {
        return this.api.createProductWithHttpInfo(param.orgId, param.data,  options).toPromise();
    }

    /**
     * create a new product in the marketplace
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
        return this.api.getProductWithHttpInfo(param.orgId, param.productId,  options).toPromise();
    }

    /**
     * get product by product id
     * get product
     * @param param the request object
     */
    public getProduct(param: ProductApiGetProductRequest, options?: ConfigurationOptions): Promise<WorkloadProduct> {
        return this.api.getProduct(param.orgId, param.productId,  options).toPromise();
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
     * list all products under the given organization
     * list products
     * @param param the request object
     */
    public listProductsWithHttpInfo(param: ProductApiListProductsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<WorkloadProduct>>> {
        return this.api.listProductsWithHttpInfo(param.orgId, param.partner, param.limit, param.offset, param.view, param.forCreateOffer, param.salesforceOpportunityId, param.salesforceQuoteId, param.hubspotDealId,  options).toPromise();
    }

    /**
     * list all products under the given organization
     * list products
     * @param param the request object
     */
    public listProducts(param: ProductApiListProductsRequest, options?: ConfigurationOptions): Promise<Array<WorkloadProduct>> {
        return this.api.listProducts(param.orgId, param.partner, param.limit, param.offset, param.view, param.forCreateOffer, param.salesforceOpportunityId, param.salesforceQuoteId, param.hubspotDealId,  options).toPromise();
    }

    /**
     * list all products under the given organization and cloud partner
     * list products by partner
     * @param param the request object
     */
    public listProductsByPartnerWithHttpInfo(param: ProductApiListProductsByPartnerRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<WorkloadProduct>>> {
        return this.api.listProductsByPartnerWithHttpInfo(param.orgId, param.partner,  options).toPromise();
    }

    /**
     * list all products under the given organization and cloud partner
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
     * Query products with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query products
     * @param param the request object
     */
    public queryProductsWithHttpInfo(param: ProductApiQueryProductsRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmProduct>> {
        return this.api.queryProductsWithHttpInfo(param.orgId, param.pageSize, param.pageNumber, param.fields, param.q, param.s,  options).toPromise();
    }

    /**
     * Query products with advanced filtering, sorting, and pagination using CRUD query language. Supports complex filters, sorting by multiple fields, and pagination.
     * query products
     * @param param the request object
     */
    public queryProducts(param: ProductApiQueryProductsRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmProduct> {
        return this.api.queryProducts(param.orgId, param.pageSize, param.pageNumber, param.fields, param.q, param.s,  options).toPromise();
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

}

import { ObservableQuotaApi } from "./ObservableAPI";
import { QuotaApiRequestFactory, QuotaApiResponseProcessor} from "../apis/QuotaApi";

export interface QuotaApiOrgOrgIdQuotaGetRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof QuotaApiorgOrgIdQuotaGet
     */
    orgId: string
}

export class ObjectQuotaApi {
    private api: ObservableQuotaApi

    public constructor(configuration: Configuration, requestFactory?: QuotaApiRequestFactory, responseProcessor?: QuotaApiResponseProcessor) {
        this.api = new ObservableQuotaApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves all service quotas for a specific organization. Creates missing quotas if any are not found.
     * List organization quotas
     * @param param the request object
     */
    public orgOrgIdQuotaGetWithHttpInfo(param: QuotaApiOrgOrgIdQuotaGetRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<any>>> {
        return this.api.orgOrgIdQuotaGetWithHttpInfo(param.orgId,  options).toPromise();
    }

    /**
     * Retrieves all service quotas for a specific organization. Creates missing quotas if any are not found.
     * List organization quotas
     * @param param the request object
     */
    public orgOrgIdQuotaGet(param: QuotaApiOrgOrgIdQuotaGetRequest, options?: ConfigurationOptions): Promise<Array<any>> {
        return this.api.orgOrgIdQuotaGet(param.orgId,  options).toPromise();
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
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39;
     * @memberof ReportApilistDailyRevenueRecords
     */
    partner?: 'AWS' | 'AZURE' | 'GCP'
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
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39;
     * @memberof ReportApilistRevenueRecordDetails
     */
    partner: 'AWS' | 'AZURE' | 'GCP'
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
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39;
     * @memberof ReportApilistRevenueRecords
     */
    partner: 'AWS' | 'AZURE' | 'GCP'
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
     * @type &#39;AWS&#39; | &#39;AZURE&#39; | &#39;GCP&#39;
     * @memberof ReportApilistUsageMeteringDailyRecords
     */
    partner: 'AWS' | 'AZURE' | 'GCP'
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
     * list daily revenue records for the given organization, partner, entitlement, or buyer, within the given date range.
     * list daily revenue records
     * @param param the request object
     */
    public listDailyRevenueRecordsWithHttpInfo(param: ReportApiListDailyRevenueRecordsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<RevenueRecord>>> {
        return this.api.listDailyRevenueRecordsWithHttpInfo(param.orgId, param.partner, param.productId, param.buyerId, param.entitlementId, param.startDate, param.endDate,  options).toPromise();
    }

    /**
     * list daily revenue records for the given organization, partner, entitlement, or buyer, within the given date range.
     * list daily revenue records
     * @param param the request object
     */
    public listDailyRevenueRecords(param: ReportApiListDailyRevenueRecordsRequest, options?: ConfigurationOptions): Promise<Array<RevenueRecord>> {
        return this.api.listDailyRevenueRecords(param.orgId, param.partner, param.productId, param.buyerId, param.entitlementId, param.startDate, param.endDate,  options).toPromise();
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
     * list the revenue records for the given organization, product, entitlement, or buyer.
     * list revenue records
     * @param param the request object
     */
    public listRevenueRecordsWithHttpInfo(param: ReportApiListRevenueRecordsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListRevenueRecordsResponse>> {
        return this.api.listRevenueRecordsWithHttpInfo(param.orgId, param.partner, param.productId, param.entitlementId, param.buyerId, param.startDate, param.endDate, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list the revenue records for the given organization, product, entitlement, or buyer.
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
     * Ticket create request
     * @type SupportTicketComment
     * @memberof SupportApicreateSupportTicketComment
     */
    body: SupportTicketComment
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
     * Ticket create request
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
     * close suuport ticket
     * close support ticket
     * @param param the request object
     */
    public closeSupportTicketWithHttpInfo(param: SupportApiCloseSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.closeSupportTicketWithHttpInfo(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * close suuport ticket
     * close support ticket
     * @param param the request object
     */
    public closeSupportTicket(param: SupportApiCloseSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.closeSupportTicket(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * create support ticket
     * create support ticket
     * @param param the request object
     */
    public createSupportTicketWithHttpInfo(param: SupportApiCreateSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.createSupportTicketWithHttpInfo(param.orgId, param.body,  options).toPromise();
    }

    /**
     * create support ticket
     * create support ticket
     * @param param the request object
     */
    public createSupportTicket(param: SupportApiCreateSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.createSupportTicket(param.orgId, param.body,  options).toPromise();
    }

    /**
     * create support ticket attachment
     * create support ticket attachment
     * @param param the request object
     */
    public createSupportTicketAttachmentWithHttpInfo(param: SupportApiCreateSupportTicketAttachmentRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<SupportTicketAttachment>>> {
        return this.api.createSupportTicketAttachmentWithHttpInfo(param.orgId, param.ticketId, param.file,  options).toPromise();
    }

    /**
     * create support ticket attachment
     * create support ticket attachment
     * @param param the request object
     */
    public createSupportTicketAttachment(param: SupportApiCreateSupportTicketAttachmentRequest, options?: ConfigurationOptions): Promise<Array<SupportTicketAttachment>> {
        return this.api.createSupportTicketAttachment(param.orgId, param.ticketId, param.file,  options).toPromise();
    }

    /**
     * create support ticket comment
     * create support ticket comment
     * @param param the request object
     */
    public createSupportTicketCommentWithHttpInfo(param: SupportApiCreateSupportTicketCommentRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicketComment>> {
        return this.api.createSupportTicketCommentWithHttpInfo(param.orgId, param.ticketId, param.body,  options).toPromise();
    }

    /**
     * create support ticket comment
     * create support ticket comment
     * @param param the request object
     */
    public createSupportTicketComment(param: SupportApiCreateSupportTicketCommentRequest, options?: ConfigurationOptions): Promise<SupportTicketComment> {
        return this.api.createSupportTicketComment(param.orgId, param.ticketId, param.body,  options).toPromise();
    }

    /**
     * get support ticket
     * get support ticket
     * @param param the request object
     */
    public getSupportTicketWithHttpInfo(param: SupportApiGetSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.getSupportTicketWithHttpInfo(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * get support ticket
     * get support ticket
     * @param param the request object
     */
    public getSupportTicket(param: SupportApiGetSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.getSupportTicket(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * list support tickets
     * list support tickets
     * @param param the request object
     */
    public listSupportTicketsWithHttpInfo(param: SupportApiListSupportTicketsRequest, options?: ConfigurationOptions): Promise<HttpInfo<ListSupportTicketsResponse>> {
        return this.api.listSupportTicketsWithHttpInfo(param.orgId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * list support tickets
     * list support tickets
     * @param param the request object
     */
    public listSupportTickets(param: SupportApiListSupportTicketsRequest, options?: ConfigurationOptions): Promise<ListSupportTicketsResponse> {
        return this.api.listSupportTickets(param.orgId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * reopen support ticket
     * reopen support ticket
     * @param param the request object
     */
    public reopenSupportTicketWithHttpInfo(param: SupportApiReopenSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.reopenSupportTicketWithHttpInfo(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * reopen support ticket
     * reopen support ticket
     * @param param the request object
     */
    public reopenSupportTicket(param: SupportApiReopenSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.reopenSupportTicket(param.orgId, param.ticketId,  options).toPromise();
    }

    /**
     * update support ticket
     * update support ticket
     * @param param the request object
     */
    public updateSupportTicketWithHttpInfo(param: SupportApiUpdateSupportTicketRequest, options?: ConfigurationOptions): Promise<HttpInfo<SupportTicket>> {
        return this.api.updateSupportTicketWithHttpInfo(param.orgId, param.ticketId, param.body,  options).toPromise();
    }

    /**
     * update support ticket
     * update support ticket
     * @param param the request object
     */
    public updateSupportTicket(param: SupportApiUpdateSupportTicketRequest, options?: ConfigurationOptions): Promise<SupportTicket> {
        return this.api.updateSupportTicket(param.orgId, param.ticketId, param.body,  options).toPromise();
    }

}

import { ObservableVendorApi } from "./ObservableAPI";
import { VendorApiRequestFactory, VendorApiResponseProcessor} from "../apis/VendorApi";

export interface VendorApiGetVendorProductRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof VendorApigetVendorProduct
     */
    orgId: string
    /**
     * Vendor ID (Company ID where is_vendor&#x3D;true)
     * Defaults to: undefined
     * @type string
     * @memberof VendorApigetVendorProduct
     */
    vendorId: string
    /**
     * Product ID (MarketplaceListing internal UUID)
     * Defaults to: undefined
     * @type string
     * @memberof VendorApigetVendorProduct
     */
    productId: string
}

export interface VendorApiListVendorProductsRequest {
    /**
     * Organization ID
     * Defaults to: undefined
     * @type string
     * @memberof VendorApilistVendorProducts
     */
    orgId: string
    /**
     * Vendor ID (Company ID where is_vendor&#x3D;true)
     * Defaults to: undefined
     * @type string
     * @memberof VendorApilistVendorProducts
     */
    vendorId: string
    /**
     * Number of items per page (default 20, max 1000)
     * Defaults to: undefined
     * @type number
     * @memberof VendorApilistVendorProducts
     */
    pageSize?: number
    /**
     * Page number (default 1)
     * Defaults to: undefined
     * @type number
     * @memberof VendorApilistVendorProducts
     */
    pageNumber?: number
    /**
     * LISP-style filter expression (e.g., \&#39;(ilike name \\
     * Defaults to: undefined
     * @type string
     * @memberof VendorApilistVendorProducts
     */
    q?: string
    /**
     * Sort fields: \&#39;field:asc,field2:desc\&#39; or \&#39;-field,field2\&#39; format (e.g., \&#39;name:asc\&#39; or \&#39;-name\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof VendorApilistVendorProducts
     */
    s?: string
}

export class ObjectVendorApi {
    private api: ObservableVendorApi

    public constructor(configuration: Configuration, requestFactory?: VendorApiRequestFactory, responseProcessor?: VendorApiResponseProcessor) {
        this.api = new ObservableVendorApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Get a specific marketplace listing/product for a vendor by its internal UUID. Returns the marketplace listing if it belongs to the specified vendor.
     * get vendor product
     * @param param the request object
     */
    public getVendorProductWithHttpInfo(param: VendorApiGetVendorProductRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgOrmMarketplaceListing>> {
        return this.api.getVendorProductWithHttpInfo(param.orgId, param.vendorId, param.productId,  options).toPromise();
    }

    /**
     * Get a specific marketplace listing/product for a vendor by its internal UUID. Returns the marketplace listing if it belongs to the specified vendor.
     * get vendor product
     * @param param the request object
     */
    public getVendorProduct(param: VendorApiGetVendorProductRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgOrmMarketplaceListing> {
        return this.api.getVendorProduct(param.orgId, param.vendorId, param.productId,  options).toPromise();
    }

    /**
     * List marketplace listings/products for a specific vendor with pagination and filtering. Returns marketplace listings linked to the vendor via company_id.
     * list vendor products
     * @param param the request object
     */
    public listVendorProductsWithHttpInfo(param: VendorApiListVendorProductsRequest, options?: ConfigurationOptions): Promise<HttpInfo<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmMarketplaceListing>> {
        return this.api.listVendorProductsWithHttpInfo(param.orgId, param.vendorId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

    /**
     * List marketplace listings/products for a specific vendor with pagination and filtering. Returns marketplace listings linked to the vendor via company_id.
     * list vendor products
     * @param param the request object
     */
    public listVendorProducts(param: VendorApiListVendorProductsRequest, options?: ConfigurationOptions): Promise<GithubComSugerioMarketplaceServicePkgCrudListBaseResponseGithubComSugerioMarketplaceServicePkgOrmMarketplaceListing> {
        return this.api.listVendorProducts(param.orgId, param.vendorId, param.pageSize, param.pageNumber, param.q, param.s,  options).toPromise();
    }

}
