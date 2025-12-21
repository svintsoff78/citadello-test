import {CalculateDeliveryRequestBodyDto} from "../dto/requests/calculateDelivery.request.body.dto";
import {DeliveryOptionResponseDto} from "../dto/responses/deliveryOption.response.dto";

/**
 * @interface DeliveryProviderInterface
 *
 * Represents a delivery service provider, e.g., CDEK, Boxberry, or any other shipping company.
 * Each provider implements this interface to calculate shipping options for a given order.
 *
 * This interface ensures that all providers follow a consistent contract so that
 * the DeliveryService can aggregate results without knowing the internal logic
 * of each provider.
 */
export interface DeliveryProviderInterface {
    /**
     * Unique code identifying the delivery provider.
     * Examples: 'cdek', 'boxberry'.
     */
    readonly provider: string;

    /**
     * Calculates available delivery options for a given order.
     *
     * @param body - The order data including cart items, weight, dimensions, total price,
     *                  and the destination address.
     *
     * @returns A Promise resolving to an array of DeliveryOptionDto objects representing
     *          the available delivery services, their cost, and estimated delivery times.
     *
     * Providers may have different pricing logic:
     * - Weight-based
     * - Fixed price per city
     * - Dynamic API-based calculations
     *
     * Errors thrown by a provider should be handled gracefully by the caller
     * to avoid breaking the entire calculation process.
     */
    calculate(
        body: CalculateDeliveryRequestBodyDto,
    ): Promise<DeliveryOptionResponseDto[]>;
}
