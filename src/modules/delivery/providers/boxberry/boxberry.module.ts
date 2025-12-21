import {Module} from "@nestjs/common";
import {BoxberryProvider} from "./boxberry.provider";

@Module({
    providers: [BoxberryProvider],
    exports: [BoxberryProvider],
})
export class BoxberryModule {}