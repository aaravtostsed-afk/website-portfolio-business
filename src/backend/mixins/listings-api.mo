import Types "../types/listings";
import ListingsLib "../lib/listings";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

mixin (
  listings : List.List<Types.Listing>,
  nextListingId : { var value : Nat },
  admins : [Principal],
) {
  public query func listListings() : async [Types.Listing] {
    ListingsLib.list(listings);
  };

  public query func getListing(id : Types.ListingId) : async ?Types.Listing {
    ListingsLib.get(listings, id);
  };

  public shared ({ caller }) func addListing(input : Types.ListingInput) : async Types.Listing {
    requireAdmin(caller);
    ListingsLib.add(listings, nextListingId, input, Time.now());
  };

  public shared ({ caller }) func updateListing(id : Types.ListingId, input : Types.ListingInput) : async Bool {
    requireAdmin(caller);
    ListingsLib.update(listings, id, input);
  };

  public shared ({ caller }) func deleteListing(id : Types.ListingId) : async Bool {
    requireAdmin(caller);
    ListingsLib.delete(listings, id);
  };

  private func requireAdmin(caller : Principal) {
    if (admins.size() == 0) { return };
    let isAdmin = admins.find(func(a) { Principal.equal(a, caller) });
    switch (isAdmin) {
      case null { Runtime.trap("Unauthorized: caller is not an admin") };
      case (?_) {};
    };
  };
};
