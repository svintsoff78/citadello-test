/**
 * @class CalculateDeliveryRequestDto
 *
 * Represents the request payload sent to the DeliveryService to calculate shipping options.
 * This DTO contains information about the customer's cart and the delivery destination.
 */
export class CalculateDeliveryRequestBodyDto {
    /**
     * The shopping cart information.
     * Contains the weight, optional dimensions, and total price of the order.
     */
    cart: {
        /**
         * Total weight of all items in kilograms.
         */
        weightKg: number;

        /**
         * Optional dimensions of the package in centimeters.
         */
        dimensionsCm?: {
            length: number;
            width: number;
            height: number;
        };

        /**
         * Total monetary value of the cart, used by some providers to calculate insurance or
         * pricing tiers.
         */
        totalPrice: number;
    };

    /**
     * The delivery destination address.
     * Providers may use this information to calculate city-specific rates,
     * regional tariffs, or delivery times.
     */
    destination: {
        /**
         * ISO country code or country name.
         */
        country: string;

        /**
         * Destination city name. Required for providers that calculate
         * prices or delivery times based on city.
         */
        city: string;
    };
}
