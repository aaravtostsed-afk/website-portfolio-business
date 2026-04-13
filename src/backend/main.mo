import Types "types/listings";
import List "mo:core/List";
import ListingsLib "lib/listings";
import ListingsApi "mixins/listings-api";
import Time "mo:core/Time";

actor {
  let listings = List.empty<Types.Listing>();
  let nextListingId = { var value : Nat = 0 };
  let admins : [Principal] = [];

  // Seed initial data on first deploy
  ListingsLib.seedData(listings, nextListingId, Time.now());

  include ListingsApi(listings, nextListingId, admins);
};
