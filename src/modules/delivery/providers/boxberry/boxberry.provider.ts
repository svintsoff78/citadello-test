import { Injectable } from '@nestjs/common';
import {DeliveryProviderInterface} from "../../interfaces/deliveryProvider.interface";
import {CalculateDeliveryRequestBodyDto} from "../../dto/requests/calculateDelivery.request.body.dto";
import {DeliveryOptionResponseDto} from "../../dto/responses/deliveryOption.response.dto";

const CITY_TARIFFS: Record<string, number> = {
    Москва: 300,
    Казань: 500,
};

/**
 * @class BoxberryProvider
 *
 * Mock implementation of a delivery provider simulating Boxberry.
 * This provider calculates the shipping price based on a fixed tariff table per city.
 * Useful for testing and development without connecting to the real Boxberry API.
 *
 * Calculation logic:
 * - price = city-specific tariff (e.g., Moscow 300 RUB, Kazan 500 RUB)
 * - default price for unknown cities = 700 RUB
 * - delivery time = 3–6 days
 */
@Injectable()
export class BoxberryProvider implements DeliveryProviderInterface {
    /** Unique provider code */
    readonly provider = 'boxberry';

    /**
     * Calculates delivery options for the given payload.
     *
     * @param body - Order data containing destination and cart.
     * @returns A Promise with a single delivery option.
     */
    async calculate(
        body: CalculateDeliveryRequestBodyDto,
    ): Promise<DeliveryOptionResponseDto[]> {
        // Представим, что Боксберри рассчитывает стоимость исходя из пункта назначения
        const price = CITY_TARIFFS[body.destination.city] ?? 700;

        return [
            {
                provider: this.provider,
                price,
                deliveryDays: { min: 3, max: 6 },
            },
        ];
    }
}
