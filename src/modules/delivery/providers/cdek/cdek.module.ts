import {Module} from "@nestjs/common";
import {CdekProvider} from "./cdek.provider";

@Module({
    providers: [CdekProvider],
    exports: [CdekProvider],
})
export class CdekModule {}