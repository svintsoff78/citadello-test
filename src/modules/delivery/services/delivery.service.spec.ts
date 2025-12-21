import {DeliveryProviderInterface} from "../interfaces/deliveryProvider.interface";
import {CalculateDeliveryRequestBodyDto} from "../dto/requests/calculateDelivery.request.body.dto";
import {DeliveryOptionResponseDto} from "../dto/responses/deliveryOption.response.dto";
import {DeliveryService} from "./delivery.service";

/**
 * @class MockCdekProvider
 *
 * Simulates the CDEK delivery provider.
 * Calculates price based purely on weight (100 RUB per kg) and
 * fixed delivery days (2–4).
 *
 * Used to test the DeliveryService aggregation logic without
 * relying on real external APIs.
 */
class MockCdekProvider implements DeliveryProviderInterface {
    provider = 'cdek';

    async calculate(payload: CalculateDeliveryRequestBodyDto): Promise<DeliveryOptionResponseDto[]> {
        return [
            {
                provider: this.provider,
                price: payload.cart.weightKg * 100,
                deliveryDays: { min: 2, max: 4 },
            },
        ];
    }
}

/**
 * @class MockBoxberryProvider
 *
 * Simulates the Boxberry delivery provider.
 * Uses fixed tariffs per city (e.g., Moscow 300 RUB, Kazan 500 RUB),
 * with a fallback price for unknown cities (700 RUB).
 * Delivery days are fixed at 3–6.
 */
class MockBoxberryProvider implements DeliveryProviderInterface {
    provider = 'boxberry';

    async calculate(payload: CalculateDeliveryRequestBodyDto): Promise<DeliveryOptionResponseDto[]> {
        const cityPrices: Record<string, number> = { Москва: 300, Казань: 500 };
        return [
            {
                provider: this.provider,
                price: cityPrices[payload.destination.city] ?? 700,
                deliveryDays: { min: 3, max: 6 },
            },
        ];
    }
}

describe('DeliveryService', () => {
    let service: DeliveryService;
    let cdek: MockCdekProvider;
    let boxberry: MockBoxberryProvider;

    /**
     * Sets up a fresh instance of DeliveryService with
     * two mock providers before each test.
     */
    beforeEach(() => {
        cdek = new MockCdekProvider();
        boxberry = new MockBoxberryProvider();
        service = new DeliveryService({ getAll: () => [cdek, boxberry] } as any);
    });

    /**
     * @test
     * Verifies that delivery options are correctly returned for Moscow.
     * Ensures that both providers contribute one option each with expected prices.
     */
    it('should return delivery options for Moscow', async () => {
        const body: CalculateDeliveryRequestBodyDto = {
            cart: { weightKg: 2, totalPrice: 1000 },
            destination: { country: 'RU', city: 'Москва' },
        };

        const result = await service.calculate(body);
        expect(result).toHaveLength(2);

        const cdekOption = result.find(o => o.provider === 'cdek');
        expect(cdekOption.price).toBe(200);

        const boxberryOption = result.find(o => o.provider === 'boxberry');
        expect(boxberryOption.price).toBe(300);
    });

    /**
     * @test
     * Verifies fallback pricing logic when the city is unknown to Boxberry.
     * CDEK still calculates based on weight.
     */
    it('should use fallback price for unknown city', async () => {
        const body: CalculateDeliveryRequestBodyDto = {
            cart: { weightKg: 1, totalPrice: 500 },
            destination: { country: 'RU', city: 'Новосибирск' },
        };

        const result = await service.calculate(body);

        const boxberryOption = result.find(o => o.provider === 'boxberry');
        expect(boxberryOption.price).toBe(700);
    });

    /**
     * @test
     * Verifies resilience when one provider fails.
     * The faulty provider throws an error, but other providers
     * should still return their delivery options.
     */
    it('should continue if one provider fails', async () => {
        const faultyProvider: DeliveryProviderInterface = {
            provider: 'faulty',

            calculate: async () => {
                throw new Error('Fail');
            },
        };

        service = new DeliveryService({
            getAll: () => [cdek, faultyProvider, boxberry],
        } as any);

        const body: CalculateDeliveryRequestBodyDto = {
            cart: { weightKg: 1, totalPrice: 500 },
            destination: { country: 'RU', city: 'Москва' },
        };

        const result = await service.calculate(body);

        expect(result.find(o => o.provider === 'cdek')).toBeDefined();
        expect(result.find(o => o.provider === 'boxberry')).toBeDefined();
        expect(result.find(o => o.provider === 'faulty')).toBeUndefined();
    });
});
