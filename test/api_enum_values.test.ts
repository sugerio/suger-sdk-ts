// Regression tests: enum values the Suger API returns must be modeled by the SDK.
//
// Hand-written (not generated). ObjectSerializer does not validate enums at runtime,
// so earlier releases passed these values through untyped; the enums simply had no
// member for them, so callers could not compare against one. Cases:
// - TimeUnit QUARTER / WEEK on a commit dimension (suger-sdk-python#7)
// - GcpPeriodDurationUnit QUARTERLY_PERIOD on a GCP private offer's fixed price (#8)
// - WorkloadProduct.productType SAAS on GCP products (#6)

import { expect, test } from "vitest";
import {
    CommitDimension,
    GcpPeriodDurationUnit,
    TimeUnit,
    WorkloadEntitlement,
    WorkloadOffer,
    WorkloadProduct,
    WorkloadProductProductTypeEnum,
} from "../models/all";
import { ObjectSerializer } from "../models/ObjectSerializer";

const quarterlyCommit = {
    key: "commit",
    name: "Quarterly commit",
    rate: 0.01,
    timeUnit: "QUARTER",
    length: 1,
};

test("every TimeUnit the API returns has an enum member", () => {
    const expected: Record<string, TimeUnit | undefined> = {
        DAY: TimeUnit.TimeUnit_DAY,
        WEEK: TimeUnit.TimeUnit_WEEK,
        MONTH: TimeUnit.TimeUnit_MONTH,
        QUARTER: TimeUnit.TimeUnit_QUARTER,
        YEAR: TimeUnit.TimeUnit_YEAR,
    };
    for (const [unit, member] of Object.entries(expected)) {
        const dim: CommitDimension = ObjectSerializer.deserialize(
            { key: "commit", timeUnit: unit },
            "CommitDimension",
            "",
        );
        expect(member).toBe(unit);
        expect(dim.timeUnit).toBe(member);
    }
});

test("offer with a quarterly commit", () => {
    const offer: WorkloadOffer = ObjectSerializer.deserialize(
        { id: "offer-1", partner: "GCP", info: { commits: [quarterlyCommit] } },
        "WorkloadOffer",
        "",
    );
    expect(offer.info?.commits?.[0]?.timeUnit).toBe(TimeUnit.TimeUnit_QUARTER);
    expect(TimeUnit.TimeUnit_QUARTER).toBe("QUARTER");
});

test("entitlement with a quarterly commit", () => {
    const entitlement: WorkloadEntitlement = ObjectSerializer.deserialize(
        { id: "ent-1", partner: "GCP", info: { commits: [quarterlyCommit] } },
        "WorkloadEntitlement",
        "",
    );
    expect(entitlement.info?.commits?.[0]?.timeUnit).toBe(TimeUnit.TimeUnit_QUARTER);
    expect(TimeUnit.TimeUnit_QUARTER).toBe("QUARTER");
});

test("GCP offer with a quarterly fixed price period", () => {
    const offer: WorkloadOffer = ObjectSerializer.deserialize(
        {
            id: "offer-2",
            partner: "GCP",
            info: {
                gcpPrivateOffer: {
                    priceModel: {
                        fixedPrice: { period: { count: 1, unit: "QUARTERLY_PERIOD" } },
                    },
                },
            },
        },
        "WorkloadOffer",
        "",
    );
    const unit = offer.info?.gcpPrivateOffer?.priceModel?.fixedPrice?.period?.unit;
    expect(GcpPeriodDurationUnit.GcpPeriodDurationUnit_QUARTERLY_PERIOD).toBe("QUARTERLY_PERIOD");
    expect(unit).toBe(GcpPeriodDurationUnit.GcpPeriodDurationUnit_QUARTERLY_PERIOD);
});

test("GCP SaaS product type", () => {
    const product: WorkloadProduct = ObjectSerializer.deserialize(
        { id: "product-1", productType: "SAAS" },
        "WorkloadProduct",
        "",
    );
    expect(WorkloadProductProductTypeEnum.Saas).toBe("SAAS");
    expect(product.productType).toBe(WorkloadProductProductTypeEnum.Saas);
});
