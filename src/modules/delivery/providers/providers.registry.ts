import {Inject, Injectable} from '@nestjs/common';
import {DeliveryProviderInterface} from "../interfaces/deliveryProvider.interface";
import {DELIVERY_PROVIDERS} from "../constants/constants";

/**
 * @class ProvidersRegistry
 *
 * Central registry for all registered delivery providers.
 * This class provides a single entry point for the DeliveryService
 * to retrieve all available providers.
 *
 * Responsibilities:
 * - Maintain a list of all providers.
 * - Allow filtering or ordering of providers in the future (e.g., by availability or priority).
 * - Abstract away direct dependency on individual provider modules.
 *
 * Usage:
 * The DeliveryService injects this registry and calls `getAll()` to get the array of providers.
 */
@Injectable()
export class ProvidersRegistry {
    constructor(
        @Inject(DELIVERY_PROVIDERS)
        private readonly providers: DeliveryProviderInterface[],
    ) {}

    /**
     * Returns all registered delivery providers.
     *
     * @returns An array of DeliveryProvider instances.
     */
    getAll(): DeliveryProviderInterface[] {
        return this.providers;
    }
}
