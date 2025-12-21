/**
 * @class DeliveryOptionDto
 *
 * Represents a single delivery option returned by a delivery provider.
 * This object includes the provider information, service code, price,
 * currency, and estimated delivery time.
 */
export class DeliveryOptionResponseDto {
    /**
     * Code of the delivery provider.
     * Examples: 'cdek', 'boxberry'.
     */
    provider: string;

    /**
     * Price of the delivery option in the specified currency.
     */
    price: number;

    /**
     * Estimated delivery time range in days.
     */
    deliveryDays: {
        /**
         * Minimum number of days for delivery.
         */
        min: number;

        /**
         * Maximum number of days for delivery.
         */
        max: number;
    };
}
