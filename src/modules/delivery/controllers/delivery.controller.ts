import { Body, Controller, Post } from '@nestjs/common';
import {DeliveryService} from "../services/delivery.service";
import {CalculateDeliveryRequestBodyDto} from "../dto/requests/calculateDelivery.request.body.dto";

/**
 * @class DeliveryController
 *
 * REST API controller for delivery cost calculation.
 * Handles incoming HTTP requests, validates the payload, and delegates
 * calculation to the DeliveryService.
 *
 * API Endpoint: POST /api/delivery/calculate
 */
@Controller('delivery')
export class DeliveryController {
    constructor(
        private readonly deliveryService: DeliveryService,
    ) {}

    /**
     * Calculates available delivery options for a given cart and destination.
     *
     * @param body - Request body containing cart and destination information.
     * @returns Promise resolving to an array of DeliveryOptionDto objects.
     *
     * Notes:
     * - Calls all registered delivery providers via DeliveryService.
     * - Returns only successful results; failed providers are silently ignored.
     * - The response may contain multiple options from different providers.
     */
    @Post('calculate')
    calculate(@Body() body: CalculateDeliveryRequestBodyDto) {
        return this.deliveryService.calculate(body);
    }
}
