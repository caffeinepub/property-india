import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  // Types
  type PropertyListing = {
    id : Nat;
    title : Text;
    description : Text;
    price : Nat;
    location : Text;
    propertyType : PropertyType;
    bedrooms : Nat;
    bathrooms : Nat;
    squareFootage : Nat;
    images : [Text];
  };

  module PropertyListing {
    public func compare(p1 : PropertyListing, p2 : PropertyListing) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  type PropertyType = {
    #residential;
    #commercial;
  };

  type Testimonial = {
    name : Text;
    rating : Nat;
    reviewText : Text;
    profileImage : ?Text;
  };

  type Branch = {
    city : Text;
    address : Text;
    contactInfo : Text;
  };

  // Persistent State
  var nextPropertyId = 0;
  let properties = Map.empty<Nat, PropertyListing>();
  let testimonials = List.empty<Testimonial>();
  let branches = List.empty<Branch>();

  // Property Management
  public shared ({ caller }) func addPropertyListing(
    title : Text,
    description : Text,
    price : Nat,
    location : Text,
    propertyType : PropertyType,
    bedrooms : Nat,
    bathrooms : Nat,
    squareFootage : Nat,
    images : [Text],
  ) : async Nat {
    let id = nextPropertyId;
    let listing : PropertyListing = {
      id;
      title;
      description;
      price;
      location;
      propertyType;
      bedrooms;
      bathrooms;
      squareFootage;
      images;
    };
    properties.add(id, listing);
    nextPropertyId += 1;
    id;
  };

  public query ({ caller }) func getPropertyListing(id : Nat) : async PropertyListing {
    switch (properties.get(id)) {
      case (null) { Runtime.trap("Property does not exist") };
      case (?listing) { listing };
    };
  };

  public query ({ caller }) func getAllProperties() : async [PropertyListing] {
    properties.values().toArray().sort();
  };

  // Search & Filtering
  public query ({ caller }) func searchProperties(
    location : ?Text,
    propertyType : ?PropertyType,
    minPrice : ?Nat,
    maxPrice : ?Nat,
    bedrooms : ?Nat,
  ) : async [PropertyListing] {
    properties.values().toArray().filter(
      func(p) {
        switch (location) {
          case (?loc) {
            if (not p.location.toLower().contains(#text(loc.toLower()))) { return false };
          };
          case (null) {};
        };
        switch (propertyType) {
          case (?ptype) {
            if (p.propertyType != ptype) { return false };
          };
          case (null) {};
        };
        switch (minPrice) {
          case (?min) { if (p.price < min) { return false } };
          case (null) {};
        };
        switch (maxPrice) {
          case (?max) { if (p.price > max) { return false } };
          case (null) {};
        };
        switch (bedrooms) {
          case (?b) { if (p.bedrooms != b) { return false } };
          case (null) {};
        };
        true;
      }
    );
  };

  // Testimonials Management
  public shared ({ caller }) func addTestimonial(
    name : Text,
    rating : Nat,
    reviewText : Text,
    profileImage : ?Text,
  ) : async () {
    let testimonial : Testimonial = {
      name;
      rating;
      reviewText;
      profileImage;
    };
    testimonials.add(testimonial);
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials.toArray();
  };

  // Branches Management
  public shared ({ caller }) func addBranch(city : Text, address : Text, contactInfo : Text) : async () {
    let branch : Branch = {
      city;
      address;
      contactInfo;
    };
    branches.add(branch);
  };

  public query ({ caller }) func getAllBranches() : async [Branch] {
    branches.toArray();
  };
};
