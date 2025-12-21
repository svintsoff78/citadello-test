import { Injectable } from '@nestjs/common';
import {ProvidersRegistry} from "../providers/providers.registry";
import {CalculateDeliveryRequestBodyDto} from "../dto/requests/calculateDelivery.request.body.dto";
import {DeliveryOptionResponseDto} from "../dto/responses/deliveryOption.response.dto";

/**
 * @class DeliveryService
 *
 * Main service responsible for orchestrating delivery cost calculation.
 * It queries all registered delivery providers and aggregates their results
 * into a single array of delivery options.
 *
 * Responsibilities:
 * - Retrieve all providers from the ProvidersRegistry.
 * - Call `calculate()` on each provider in parallel.
 * - Handle provider errors gracefully, ignoring failed providers.
 * - Flatten and return the combined list of delivery options.
 */
@Injectable()
export class DeliveryService {
    constructor(
        private readonly deliveryProvidersRegistry: ProvidersRegistry,
    ) {}

    /**
     * Calculates all available delivery options for a given cart and destination.
     *
     * @param payload - The request data including cart weight, dimensions, total price, and destination.
     *
     * @returns A Promise resolving to an array of DeliveryOptionDto objects from all providers.
     *
     * Notes:
     * - Providers are called in parallel using Promise.allSettled to prevent
     *   a single slow or failing provider from blocking others.
     * - The order of delivery options in the returned array is not guaranteed.
     */
    async calculate(
        payload: CalculateDeliveryRequestBodyDto,
    ): Promise<DeliveryOptionResponseDto[]> {
        const providers = this.deliveryProvidersRegistry.getAll();

        const results = await Promise.allSettled(
            providers.map((provider) => provider.calculate(payload)),
        );

        return results
            .filter((result): result is PromiseFulfilledResult<DeliveryOptionResponseDto[]> => result.status === 'fulfilled')
            .flatMap((result) => result.value);
    }
}
