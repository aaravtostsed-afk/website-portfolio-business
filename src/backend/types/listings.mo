module {
  public type ListingId = Nat;

  public type Listing = {
    id : ListingId;
    title : Text;
    url : Text;
    description : Text;
    isSponsored : Bool;
    isPremium : Bool;
    createdAt : Int;
  };

  public type ListingInput = {
    title : Text;
    url : Text;
    description : Text;
    isSponsored : Bool;
    isPremium : Bool;
  };
};
