import {Module} from "@nestjs/common";
import {CdekModule} from "./cdek/cdek.module";
import {BoxberryModule} from "./boxberry/boxberry.module";
import {ProvidersRegistry} from "./providers.registry";
import {DELIVERY_PROVIDERS} from "../constants/constants";
import {CdekProvider} from "./cdek/cdek.provider";
import {BoxberryProvider} from "./boxberry/boxberry.provider";

/**
 * @class ProvidersModule
 *
 * Module responsible for aggregating all delivery providers.
 * Registers the ProvidersRegistry and wires all provider modules together.
 *
 * Responsibilities:
 * - Import individual provider modules (e.g., CDEK, Boxberry).
 * - Aggregate providers into a single array using a factory function.
 * - Export ProvidersRegistry for use in DeliveryService.
 *
 * This design allows adding new providers without modifying the DeliveryService
 * or controller logic.
 */
@Module({
    imports: [CdekModule, BoxberryModule],
    providers: [
        {
            provide: DELIVERY_PROVIDERS,
            useFactory: (
                cdek: CdekProvider,
                boxberry: BoxberryProvider,
            ) => [cdek, boxberry],
            inject: [CdekProvider, BoxberryProvider],
        },

        ProvidersRegistry
    ],
    exports: [ProvidersRegistry],
})
export class ProvidersModule {}