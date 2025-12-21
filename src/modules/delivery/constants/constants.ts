/**
 * @constant DELIVERY_PROVIDERS
 *
 * Injection token used to register and inject an array of all available delivery providers.
 *
 * Usage:
 * - Each provider (e.g., MockCdekProvider, MockBoxberryProvider) is aggregated
 *   under this token in the ProvidersModule using a factory function.
 * - DeliveryService or any other consumer can inject this token to retrieve
 *   the full list of providers without knowing their concrete implementations.
 *
 * Purpose:
 * - Decouples DeliveryService from specific provider classes.
 * - Allows easy addition of new providers without modifying the service or controller.
 * - Centralizes provider management for better maintainability and testability.
 */
export const DELIVERY_PROVIDERS = 'DELIVERY_PROVIDERS';