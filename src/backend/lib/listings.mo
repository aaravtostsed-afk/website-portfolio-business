import Types "../types/listings";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type Listing = Types.Listing;
  public type ListingInput = Types.ListingInput;

  public func list(listings : List.List<Listing>) : [Listing] {
    listings.toArray();
  };

  public func get(listings : List.List<Listing>, id : Types.ListingId) : ?Listing {
    listings.find(func(l) { l.id == id });
  };

  public func add(listings : List.List<Listing>, nextId : { var value : Nat }, input : ListingInput, now : Int) : Listing {
    let id = nextId.value;
    nextId.value += 1;
    let listing : Listing = {
      id;
      title = input.title;
      url = input.url;
      description = input.description;
      isSponsored = input.isSponsored;
      isPremium = input.isPremium;
      createdAt = now;
    };
    listings.add(listing);
    listing;
  };

  public func update(listings : List.List<Listing>, id : Types.ListingId, input : ListingInput) : Bool {
    let existing = listings.find(func(l) { l.id == id });
    switch (existing) {
      case null { false };
      case (?_) {
        listings.mapInPlace(func(l) {
          if (l.id == id) {
            { l with
              title = input.title;
              url = input.url;
              description = input.description;
              isSponsored = input.isSponsored;
              isPremium = input.isPremium;
            }
          } else { l }
        });
        true;
      };
    };
  };

  public func delete(listings : List.List<Listing>, id : Types.ListingId) : Bool {
    let existing = listings.find(func(l) { l.id == id });
    switch (existing) {
      case null { false };
      case (?_) {
        let filtered = listings.filter(func(l) { l.id != id });
        listings.clear();
        listings.append(filtered);
        true;
      };
    };
  };

  public func seedData(listings : List.List<Listing>, nextId : { var value : Nat }, now : Int) {
    let seeds : [ListingInput] = [
      {
        title = "HushMap";
        url = "https://hushmap-5e9.caffeine.xyz";
        description = "A quiet place to explore and discover hidden locations";
        isSponsored = false;
        isPremium = false;
      },
      {
        title = "DevelopersHub";
        url = "https://devlopershub-h61.caffeine.xyz/";
        description = "A community hub and resource center for software developers";
        isSponsored = false;
        isPremium = false;
      },
      {
        title = "Elite Showcase";
        url = "https://elite-showcase-website-0gd.caffeine.xyz/";
        description = "Premium portfolio and showcase website for elite professionals";
        isSponsored = false;
        isPremium = true;
      },
      {
        title = "VFX Builder";
        url = "https://vfxbuilder-dys.caffeine.xyz/";
        description = "Powerful visual effects builder and design tool";
        isSponsored = true;
        isPremium = false;
      },
      {
        title = "Tessco Products";
        url = "https://tessco-products-site-x97.caffeine.xyz/";
        description = "Product catalog and online store for Tessco solutions";
        isSponsored = false;
        isPremium = false;
      },
      {
        title = "App Builder Landing";
        url = "https://app-builder-landing-943.caffeine.xyz/";
        description = "Powerful drag-and-drop app builder platform for creating web applications without coding";
        isSponsored = false;
        isPremium = false;
      },
    ];
    for (seed in seeds.values()) {
      ignore add(listings, nextId, seed, now);
    };
  };
};
