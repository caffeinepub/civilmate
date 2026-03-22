import Order "mo:core/Order";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Set "mo:core/Set";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  // FORMULA DATA STRUCTURE

  type Formula = {
    id : Nat;
    name : Text;
    equation : Text;
    description : Text;
    category : Text;
    variablesJson : Text;
  };

  module Formula {
    public func compare(f1 : Formula, f2 : Formula) : Order.Order {
      Nat.compare(f1.id, f2.id);
    };
  };

  // BOOKMARK DATA STRUCTURE

  type Bookmark = {
    toolId : Nat;
    toolName : Text;
    toolType : Text;
  };

  module Bookmark {
    public func compare(b1 : Bookmark, b2 : Bookmark) : Order.Order {
      Nat.compare(b1.toolId, b2.toolId);
    };
  };

  // STORE FORMULAS (SEED 10 CIVIL ENGINEERING FORMULAS)

  let formulas = Map.fromIter<Nat, Formula>(
    [
      (1, {
        id = 1;
        name = "Beam Bending";
        equation = "M = E*I*k";
        description = "Bending moment in a beam";
        category = "Structural";
        variablesJson = "{\"M\":\"Moment\",\"E\":\"Modulus of Elasticity\",\"I\":\"Moment of Inertia\",\"k\":\"Curvature\"}";
      }),
      (2, {
        id = 2;
        name = "Flow Rate";
        equation = "Q = A*v";
        description = "Flow rate calculation";
        category = "Hydraulics";
        variablesJson = "{\"Q\":\"Flow Rate\",\"A\":\"Area\",\"v\":\"Velocity\"}";
      }),
      (3, {
        id = 3;
        name = "Hydrostatic Pressure";
        equation = "P = pgh";
        description = "Pressure due to water depth";
        category = "Hydraulics";
        variablesJson = "{\"P\":\"Pressure\",\"p\":\"Density\",\"g\":\"Gravity\",\"h\":\"Height\"}";
      }),
      (4, {
        id = 4;
        name = "Shear Force";
        equation = "V = w*L/2";
        description = "Maximum shear force in a simply supported beam";
        category = "Structural";
        variablesJson = "{\"V\":\"Shear Force\",\"w\":\"Load\",\"L\":\"Length\"}";
      }),
      (5, {
        id = 5;
        name = "Mohr's Circle";
        equation = "σ1, σ2 = (σx + σy)/2 ± sqrt(((σx - σy)/2)^2 + τxy^2)";
        description = "Principal stresses using Mohr's circle";
        category = "Structural";
        variablesJson = "{\"σ1\":\"Principal Stress 1\",\"σ2\":\"Principal Stress 2\",\"σx\":\"Normal Stress X\",\"σy\":\"Normal Stress Y\",\"τxy\":\"Shear Stress\"}";
      }),
      (6, {
        id = 6;
        name = "Settlement Calculation";
        equation = "S = ΔH = H0 - H";
        description = "Settlement of soil due to load";
        category = "Geotechnical";
        variablesJson = "{\"S\":\"Settlement\",\"ΔH\":\"Change in Height\",\"H0\":\"Original Height\",\"H\":\"Height after load\"}";
      }),
      (7, {
        id = 7;
        name = "Critical Height of Slope";
        equation = "Hc = c/(γ*tan(ϕ))";
        description = "Critical height of a slope";
        category = "Geotechnical";
        variablesJson = "{\"Hc\":\"Critical Height\",\"c\":\"Cohesion\",\"γ\":\"Unit Weight\",\"ϕ\":\"Angle of Internal Friction\"}";
      }),
      (8, {
        id = 8;
        name = "Compressive Strength";
        equation = "σ = P/A";
        description = "Compressive strength calculation";
        category = "Materials";
        variablesJson = "{\"σ\":\"Compressive Strength\",\"P\":\"Load\",\"A\":\"Area\"}";
      }),
      (9, {
        id = 9;
        name = "Area of Circle";
        equation = "A = π*r^2";
        description = "Area calculation for a circle";
        category = "Geometry";
        variablesJson = "{\"A\":\"Area\",\"r\":\"Radius\"}";
      }),
      (10, {
        id = 10;
        name = "Volume of Cylinder";
        equation = "V = π*r^2*h";
        description = "Volume calculation for a cylinder";
        category = "Geometry";
        variablesJson = "{\"V\":\"Volume\",\"r\":\"Radius\",\"h\":\"Height\"}";
      }),
    ].values(),
  );

  // USER BOOKMARKS STORE

  let bookmarks = Map.empty<Principal, Set.Set<Bookmark>>();

  // FORMULA FUNCTIONS

  public query func getAllFormulas() : async [Formula] {
    formulas.values().toArray().sort();
  };

  public query func getFormulasByCategory(category : Text) : async [Formula] {
    formulas.values().filter(
      func(f) {
        Text.equal(f.category, category);
      }
    ).toArray().sort();
  };

  public query func searchFormulasByKeyword(keyword : Text) : async [Formula] {
    let keywordLower = keyword.toLower();
    formulas.values().filter(
      func(f) {
        f.name.toLower().contains(#text keywordLower) or
        f.description.toLower().contains(#text keywordLower) or
        f.category.toLower().contains(#text keywordLower);
      }
    ).toArray().sort();
  };

  // BOOKMARK FUNCTIONS

  public shared ({ caller }) func addBookmark(bookmark : Bookmark) : async () {
    if (not formulas.containsKey(bookmark.toolId)) {
      Runtime.trap("Formula does not exist");
    };

    let currentBookmarks = switch (bookmarks.get(caller)) {
      case (null) { Set.empty<Bookmark>() };
      case (?bms) { bms };
    };

    if (currentBookmarks.contains(bookmark)) {
      Runtime.trap("Bookmark already exists");
    };

    currentBookmarks.add(bookmark);
  };

  public shared ({ caller }) func removeBookmark(toolId : Nat) : async () {
    let currentBookmarks = switch (bookmarks.get(caller)) {
      case (null) { Runtime.trap("No bookmarks found") };
      case (?bms) { bms };
    };

    let bookmarkToRemove = switch (formulas.get(toolId)) {
      case (null) { Runtime.trap("Bookmark does not exist") };
      case (?formula) {
        {
          toolId = formula.id;
          toolName = formula.name;
          toolType = formula.category;
        };
      };
    };

    if (not currentBookmarks.contains(bookmarkToRemove)) {
      Runtime.trap("Bookmark does not exist");
    };

    currentBookmarks.remove(bookmarkToRemove);
  };

  public query ({ caller }) func getBookmarks() : async [Bookmark] {
    switch (bookmarks.get(caller)) {
      case (null) { [] };
      case (?bms) { bms.toArray().sort() };
    };
  };
};
