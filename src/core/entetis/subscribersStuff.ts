import {SubscriptionQuantityType} from "../../types/types";

export class SubscribersStuff {
    term: SubscriptionQuantityType;
    callback: (payload: any) => void;
    unsubscribe: () => void;

    constructor(callback:any, unsubscribe:any, term: SubscriptionQuantityType = "always") {
        this.term = term;
        this.callback = callback;
        this.unsubscribe = unsubscribe;
    }
}
