import { Injectable } from '@nestjs/common';
import {DeliveryProviderInterface} from "../../interfaces/deliveryProvider.interface";
import {CalculateDeliveryRequestBodyDto} from "../../dto/requests/calculateDelivery.request.body.dto";
import {DeliveryOptionResponseDto} from "../../dto/responses/deliveryOption.response.dto";

/**
 * @class CdekProvider
 *
 * Mock implementation of a delivery provider simulating CDEK.
 * This provider calculates the shipping price based on total weight.
 * Useful for testing and development without connecting to the real CDEK API.
 *
 * Calculation logic:
 * - price = weightKg * 100 RUB
 * - delivery time = 2–4 days
 */
@Injectable()
export class CdekProvider implements DeliveryProviderInterface {
    /** Unique provider code */
    readonly provider = 'cdek';

    /**
     * Calculates delivery options for the given payload.
     *
     * @param body - Order data containing weight and destination.
     * @returns A Promise with a single delivery option.
     */
    async calculate(
        body: CalculateDeliveryRequestBodyDto,
    ): Promise<DeliveryOptionResponseDto[]> {
        const price = Math.ceil(body.cart.weightKg * 100);

        return [
            {
                provider: this.provider,
                price,
                deliveryDays: { min: 2, max: 4 },
            },
        ];
    }
}
