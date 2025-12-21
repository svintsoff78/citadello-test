import { Module } from '@nestjs/common';
import {DeliveryService} from "./services/delivery.service";
import {DeliveryController} from "./controllers/delivery.controller";
import {ProvidersModule} from "./providers/providers.module";

/**
 * @class DeliveryModule
 *
 * Main feature module for delivery calculation.
 * Exposes DeliveryController and DeliveryService,
 * and imports ProvidersModule to access all registered delivery providers.
 *
 * Responsibilities:
 * - Handle HTTP requests for delivery calculation.
 * - Delegate business logic to DeliveryService.
 * - Ensure providers are properly injected via ProvidersModule.
 */
@Module({
    imports: [ProvidersModule],
    controllers: [DeliveryController],
    providers: [DeliveryService],
})
export class DeliveryModule {}
