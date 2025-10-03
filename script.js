function getGame(typeInput, features,platforms ){
    
//first, get the user inputs from choosing and save them to variables. 
//saves what the user types into the typeInput text box to the variable comment
//   var typeInput = document.getElementById("type").value;
//saves what the user types into the features text box to the variable comment
//   var features = document.getElementById("features").value;
 //saves what the user types into the platforms text box to the variable comment
//   var platforms = document.getElementById("platforms").value;
  console.log(typeInput);
  console.log(features);
  console.log(platforms);

  var game = 0
//use those variables and some contitionals to determine what the price of the ticket should be
//If the typeInput is "Action" and the features is "Single-player" & "Multiplayer" & "Cooperative Play" & "PvP" & "Open World" & "Survial Mechanics" 
// and is the platforms "PC" & "xbox" & "Nintendo" & "Mobile" & "PlayStation" then the game generator 
// will provide a game for the player
if (typeInput=="Action" && features== 0 && platforms=="PC") 
{
    game= "The Witcher 3: Wild Hunt";
}
else if (typeInput=="Action" && features== 1 && platforms=="PC") 
{
    game= "Call of Duty: Warzone";
}
else if (typeInput=="Action" && features== "Cooperative Play" && platforms=="PC") 
{
    game= "Left 4 Dead 2";
}
else if (typeInput=="Action" && features== "PvP" && platforms=="PC") 
{
    game= "Fortnite";
}
else if (typeInput=="Action" && features== "Open World" && platforms=="PC") 
{
    game= "Grand Theft Auto V";
}
else if (typeInput=="Action" && features== "Survial Mechanics" && platforms=="PC") 
{
    game= "Subnautica";
}
else if (typeInput=="Action" && features== 0 && platforms=="xbox") 
{
    game= "The Witcher 3: Wild Hunt";
}
else if (typeInput=="Action" && features== 1 && platforms=="xbox") 
{
    game= "Destiny 2";
}
else if (typeInput=="Action" && features== "Cooperative Play" && platforms=="xbox") 
{
    game= "A Way Out";
}
else if (typeInput=="Action" && features== "PvP" && platforms=="xbox") 
{
    game= "Call of Duty: Warzone";
}
else if (typeInput=="Action" && features== "Open World" && platforms=="xbox") 
{
    game= "Red Dead Redemption 2";
}
else if (typeInput=="Action" && features== "Survial Mechanics" && platforms=="xbox") 
{
    game= "The Long Dark";
}
else if (typeInput=="Action" && features== 0 && platforms=="Nintendo") 
{
    game= "The Legend of Zelda: Breath of the Wild";
}
else if (typeInput=="Action" && features== 1 && platforms=="Nintendo") 
{
    game= "Super Smash Bros. Ultimate";
}
else if (typeInput=="Action" && features== "Cooperative Play" && platforms=="Nintendo") 
{
    game= "Overcooked! 2";
}
else if (typeInput=="Action" && features== "PvP" && platforms=="Nintendo") 
{
    game= "Splatoon 2";
}
else if (typeInput=="Action" && features== "Open World" && platforms=="Nintendo") 
{
    game= "The Legend of Zelda: Breath of the Wild";
}
else if (typeInput=="Action" && features== "Survial Mechanics" && platforms=="Nintendo") 
{
    game= "Minecraft";
}
else if (typeInput=="Action" && features== 0 && platforms=="Mobile") 
{
    game= "Monument Valley 2";
}
else if (typeInput=="Action" && features== 1 && platforms=="Mobile") 
{
    game= "PUBG Mobile";
}
else if (typeInput=="Action" && features== "Cooperative Play" && platforms=="Mobile") 
{
    game= "Left to Survive";
}
else if (typeInput=="Action" && features== "PvP" && platforms=="Mobile") 
{
    game= "Clash Royale";
}
else if (typeInput=="Action" && features== "Open World" && platforms=="Mobile") 
{
    game= "GTA: San Andreas";
}
else if (typeInput=="Action" && features== "Survial Mechanics" && platforms=="Mobile") 
{
    game= "Last Day on Earth: Survival";
}
else if (typeInput=="Action" && features== 0 && platforms=="PlayStation") 
{
    game= "God of War";
}
else if (typeInput=="Action" && features== 1 && platforms=="PlayStation") 
{
    game= "Apex Legends";
}
else if (typeInput=="Action" && features== "Cooperative Play" && platforms=="PlayStation") 
{
    game= "Deep Rock Galactic";
}
else if (typeInput=="Action" && features== "PvP" && platforms=="PlayStation") 
{
    game= "Call of Duty: Warzone";
}
else if (typeInput=="Action" && features== "Open World" && platforms=="PlayStation") 
{
    game= "Red Dead Redemption 2";
}
else if (typeInput=="Action" && features== "Survial Mechanics" && platforms=="PlayStation") 
{
    game= "The Last of Us Part II";
}

// Adventure
//use those variables and some contitionals to determine what the price of the ticket should be
//If the typeInput is "Adventure" and the features is "Single-player" & "Multiplayer" & "Cooperative Play" & "PvP" & "Open World" & "Survial Mechanics" 
// and is the platforms "PC" & "xbox" & "Nintendo" & "Mobile" & "PlayStation" then the game generator 
// will provide a game for the player
else if (typeInput=="Adventure" && features== 0 && platforms=="PC") 
{
    game= "The Elder Scrolls V: Skyrim";
}
else if (typeInput=="Adventure" && features== 1 && platforms=="PC") 
{
    game= "Sea of Thieves";
}
else if (typeInput=="Adventure" && features== "Cooperative Play" && platforms=="PC") 
{
    game= "Borderlands 3";
}
else if (typeInput=="Adventure" && features== "PvP" && platforms=="PC") 
{
    game= "Hunt: Showdown";
}
else if (typeInput=="Adventure" && features== "Open World" && platforms=="PC") 
{
    game= "Red Dead Redemption 2";
}
else if (typeInput=="Adventure" && features== "Survial Mechanics" && platforms=="PC") 
{
    game= "Don't Starve Together";
}
else if (typeInput=="Adventure" && features== 0 && platforms=="xbox") 
{
    game= "The Witcher 3: Wild Hunt";
}
else if (typeInput=="Adventure" && features== 1 && platforms=="xbox") 
{
    game= "Sea of Thieves";
}
else if (typeInput=="Adventure" && features== "Cooperative Play" && platforms=="xbox") 
{
    game= "A Way Out";
}
else if (typeInput=="Adventure" && features== "PvP" && platforms=="xbox") 
{
    game= "Fortnite";
}
else if (typeInput=="Adventure" && features== "Open World" && platforms=="xbox") 
{
    game= "Red Dead Redemption 2";
}
else if (typeInput=="Adventure" && features== "Survial Mechanics" && platforms=="xbox") 
{
    game= "The Long Dark";
}
else if (typeInput=="Adventure" && features== 0 && platforms=="Nintendo") 
{
    game= "Hollow Knight";
}
else if (typeInput=="Adventure" && features== 1 && platforms=="Nintendo") 
{
    game= "Rocket League";
}
else if (typeInput=="Adventure" && features== "Cooperative Play" && platforms=="Nintendo") 
{
    game= "Donkey Kong Country: Tropical Freeze";
}
else if (typeInput=="Adventure" && features== "PvP" && platforms=="Nintendo") 
{
    game= "Mario Kart 8 Deluxe";
}
else if (typeInput=="Adventure" && features== "Open World" && platforms=="Nintendo") 
{
    game= "Xenoblade Chronicles 2";
}
else if (typeInput=="Adventure" && features== "Survial Mechanics" && platforms=="Nintendo") 
{
    game= "ARK: Survival Evolved";
}
else if (typeInput=="Adventure" && features== 0 && platforms=="Mobile") 
{
    game= "Monument Valley 2";
}
else if (typeInput=="Adventure" && features== 1 && platforms=="Mobile") 
{
    game= "PUBG Mobile";
}
else if (typeInput=="Adventure" && features== "Cooperative Play" && platforms=="Mobile") 
{
    game= "Brawl Stars";
}
else if (typeInput=="Adventure" && features== "PvP" && platforms=="Mobile") 
{
    game= "Clash Royale";
}
else if (typeInput=="Adventure" && features== "Open World" && platforms=="Mobile") 
{
    game= "Genshin Impact";
}
else if (typeInput=="Adventure" && features== "Survial Mechanics" && platforms=="Mobile") 
{
    game= "Last Day on Earth: Survival";
}
else if (typeInput=="Adventure" && features== 0 && platforms=="PlayStation") 
{
    game= "Horizon Zero Dawn";
}
else if (typeInput=="Adventure" && features== 1 && platforms=="PlayStation") 
{
    game= "Overwatch";
}
else if (typeInput=="Adventure" && features== "Cooperative Play" && platforms=="PlayStation") 
{
    game= "Diablo III: Eternal Collection";
}
else if (typeInput=="Adventure" && features== "PvP" && platforms=="PlayStation") 
{
    game= "Street Fighter V";
}
else if (typeInput=="Adventure" && features== "Open World" && platforms=="PlayStation") 
{
    game= "Red Dead Redemption 2";
}
else if (typeInput=="Adventure" && features== "Survial Mechanics" && platforms=="PlayStation") 
{
    game= "Don't Starve Together";
}

//Role-Playing
//use those variables and some contitionals to determine what the price of the ticket should be
//If the typeInput is "Role-Playing" and the features is "Single-player" & "Multiplayer" & "Cooperative Play" & "PvP" & "Open World" & "Survial Mechanics" 
// and is the platforms "PC" & "xbox" & "Nintendo" & "Mobile" & "PlayStation" then the game generator 
// will provide a game for the player
else if (typeInput=="Role-Playing" && features== 0 && platforms=="PC") 
{
    game= "The Witcher 3: Wild Hunt";
}
else if (typeInput=="Role-Playing" && features== 1 && platforms=="PC") 
{
    game= "Final Fantasy XIV";
}
else if (typeInput=="Role-Playing" && features== "Cooperative Play" && platforms=="PC") 
{
    game= "Monster Hunter: World";
}
else if (typeInput=="Role-Playing" && features== "PvP" && platforms=="PC") 
{
    game= "Dark Souls III";
}
else if (typeInput=="Role-Playing" && features== "Open World" && platforms=="PC") 
{
    game= "Elder Scrolls V: Skyrim";
}
else if (typeInput=="Role-Playing" && features== "Survial Mechanics" && platforms=="PC") 
{
    game= "Fallout 4";
}
else if (typeInput=="Role-Playing" && features== 0 && platforms=="xbox") 
{
    game= "Elden Ring";
}
else if (typeInput=="Role-Playing" && features== 1 && platforms=="xbox") 
{
    game= "Sea of Thieves";
}
else if (typeInput=="Role-Playing" && features== "Cooperative Play" && platforms=="xbox") 
{
    game= "Destiny 2";
}
else if (typeInput=="Role-Playing" && features== "PvP" && platforms=="xbox") 
{
    game= "The Elder Scrolls Online";
}
else if (typeInput=="Role-Playing" && features== "Open World" && platforms=="xbox") 
{
    game= "Fable II";
}
else if (typeInput=="Role-Playing" && features== "Survial Mechanics" && platforms=="xbox") 
{
    game= "State of Decay 2";
}
else if (typeInput=="Role-Playing" && features== 0 && platforms=="Nintendo") 
{
    game= "Xenoblade Chronicles 2";
}
else if (typeInput=="Role-Playing" && features== 1 && platforms=="Nintendo") 
{
    game= "Super Smash Bros. Ultimate";
}
else if (typeInput=="Role-Playing" && features== "Cooperative Play" && platforms=="Nintendo") 
{
    game= "Diablo III: Eternal Collection";
}
else if (typeInput=="Role-Playing" && features== "PvP" && platforms=="Nintendo") 
{
    game= "Pokémon Sword and Shield";
}
else if (typeInput=="Role-Playing" && features== "Open World" && platforms=="Nintendo") 
{
    game= "The Legend of Zelda: Breath of the Wild";
}
else if (typeInput=="Role-Playing" && features== "Survial Mechanics" && platforms=="Nintendo") 
{
    game= "Don't Starve: Nintendo Switch Edition";
}
else if (typeInput=="Role-Playing" && features== 0 && platforms=="Mobile") 
{
    game= "Genshin Impact";
}
else if (typeInput=="Role-Playing" && features== 1 && platforms=="Mobile") 
{
    game= "Lineage 2: Revolution";
}
else if (typeInput=="Role-Playing" && features== "Cooperative Play" && platforms=="Mobile") 
{
    game= "Albion Online";
}
else if (typeInput=="Role-Playing" && features== "PvP" && platforms=="Mobile") 
{
    game= "Arena of Valor";
}
else if (typeInput=="Role-Playing" && features== "Open World" && platforms=="Mobile") 
{
    game= "The Elder Scrolls: Blades";
}
else if (typeInput=="Role-Playing" && features== "Survial Mechanics" && platforms=="Mobile") 
{
    game= "Last Day on Earth: Survival";
}
else if (typeInput=="Role-Playing" && features== 0 && platforms=="PlayStation") 
{
    game= "The Witcher 3: Wild Hunt";
}
else if (typeInput=="Role-Playing" && features== 1 && platforms=="PlayStation") 
{
    game= "Horizon Zero Dawn";
}
else if (typeInput=="Role-Playing" && features== "Cooperative Play" && platforms=="PlayStation") 
{
    game= "Grand Theft Auto V";
}
else if (typeInput=="Role-Playing" && features== "PvP" && platforms=="PlayStation") 
{
    game= "Monster Hunter: World";
}
else if (typeInput=="Role-Playing" && features== "Open World" && platforms=="PlayStation")
{
    game= "Call of Duty: Warzone";
}
else if (typeInput=="Role-Playing" && features== "Survial Mechanics" && platforms=="PlayStation")
{
    game= "No Mans Sky";
}

//Shooter
//use those variables and some contitionals to determine what the price of the ticket should be
//If the typeInput is "Shooter" and the features is "Single-player" & "Multiplayer" & "Cooperative Play" & "PvP" & "Open World" & "Survial Mechanics" 
// and is the platforms "PC" & "xbox" & "Nintendo" & "Mobile" & "PlayStation" then the game generator 
// will provide a game for the player
else if (typeInput=="Shooter" && features== 0 && platforms=="PC") 
{
    game= "Far Cry 5";
}
else if (typeInput=="Shooter" && features== 1 && platforms=="PC") 
{
    game= "DOOM Eternal";
}
else if (typeInput=="Shooter" && features== "Cooperative Play" && platforms=="PC") 
{
    game= "Call of Duty: Warzone";
}
else if (typeInput=="Shooter" && features== "PvP" && platforms=="PC") 
{
    game= "Left 4 Dead 2";
}
else if (typeInput=="Shooter" && features== "Open World" && platforms=="PC")
{
    game= "Apex Legends";
}
else if (typeInput=="Shooter" && features== "Survial Mechanics" && platforms=="PC")
{
    game= "Rust";
}
else if (typeInput=="Shooter" && features== 0 && platforms=="xbox") 
{
    game= "Halo Infinite";
}
else if (typeInput=="Shooter" && features== 1 && platforms=="xbox") 
{
    game= "Far Cry 6";
}
else if (typeInput=="Shooter" && features== "Cooperative Play" && platforms=="xbox") 
{
    game= "Call of Duty: Warzone";
}
else if (typeInput=="Shooter" && features== "PvP" && platforms=="xbox") 
{
    game= "Back 4 Blood";
}
else if (typeInput=="Shooter" && features== "Open World" && platforms=="xbox")
{
    game= "Apex Legends";
}
else if (typeInput=="Shooter" && features== "Survial Mechanics" && platforms=="xbox")
{
    game= "State of Decay 2";
}
else if (typeInput=="Shooter" && features== 0 && platforms=="Nintendo") 
{
    game= "Splatoon 3";
}
else if (typeInput=="Shooter" && features== 1 && platforms=="Nintendo") 
{
    game= "DOOM Eternal";
}
else if (typeInput=="Shooter" && features== "Cooperative Play" && platforms=="Nintendo") 
{
    game= "Fortnite";
}
else if (typeInput=="Shooter" && features== "PvP" && platforms=="Nintendo") 
{
    game= "Minecraft";
}
else if (typeInput=="Shooter" && features== "Open World" && platforms=="Nintendo")
{
    game= "Rocket League";
}
else if (typeInput=="Shooter" && features== "Survial Mechanics" && platforms=="Nintendo")
{
    game= "The Legend of Zelda: Breath of the Wild";
}
else if (typeInput=="Shooter" && features== 0 && platforms=="Mobile")
{
    game= "Modern Combat 5: Blackout";
}
else if (typeInput=="Shooter" && features== 1 && platforms=="Mobile") 
{
    game= "Shadowgun Legends";
}
else if (typeInput=="Shooter" && features== "Cooperative Play" && platforms=="Mobile") 
{
    game= "Battlefield Mobile";
}
else if (typeInput=="Shooter" && features== "PvP" && platforms=="Mobile") 
{
    game= "Zombieland: Survival Run";
}
else if (typeInput=="Shooter" && features== "Open World" && platforms=="Mobile")
{
    game= "Respawnables";
}
else if (typeInput=="Shooter" && features== "Survial Mechanics" && platforms=="Mobile")
{
    game= "Last Day on Earth: Survival";
}
else if (typeInput=="Shooter" && features== 0 && platforms=="PlayStation")
{
    game= "Borderlands 3";
}
else if (typeInput=="Shooter" && features== 1 && platforms=="PlayStation") 
{
    game= "DOOM Eternal";
}
else if (typeInput=="Shooter" && features== "Cooperative Play" && platforms=="PlayStation") 
{
    game= "Apex Legends";
}
else if (typeInput=="Shooter" && features== "PvP" && platforms=="PlayStation") 
{
    game= "Tom Clancy's Ghost Recon Wildlands";
}
else if (typeInput=="Shooter" && features== "Open World" && platforms=="PlayStation")
{
    game= "Call of Duty: Warzone";
}
else if (typeInput=="Shooter" && features== "Survial Mechanics" && platforms=="PlayStation")
{
    game= "Rust";
}

//Strategy
//use those variables and some contitionals to determine what the price of the ticket should be
//If the typeInput is "Strategyr" and the features is "Single-player" & "Multiplayer" & "Cooperative Play" & "PvP" & "Open World" & "Survial Mechanics" 
// and is the platforms "PC" & "xbox" & "Nintendo" & "Mobile" & "PlayStation" then the game generator 
// will provide a game for the player
else if (typeInput=="Strategy" && features== 0 && platforms=="PC")
{
    game= "Civilization VI";
}
else if (typeInput=="Strategy" && features== 1 && platforms=="PC") 
{
    game= "XCOM 2";
}
else if (typeInput=="Strategy" && features== "Cooperative Play" && platforms=="PC") 
{
    game= "Total War: Warhammer II";
}
else if (typeInput=="Strategy" && features== "PvP" && platforms=="PC") 
{
    game= "They Are Billions";
}
else if (typeInput=="Strategy" && features== "Open World" && platforms=="PC")
{
    game= "StarCraft II";
}
else if (typeInput=="Strategy" && features== "Survial Mechanics" && platforms=="PC")
{
    game= "Banished";
}
else if (typeInput=="Strategy" && features== 0 && platforms=="xbox")
{
    game= "Anno 1800";
}
else if (typeInput=="Strategy" && features== 1 && platforms=="xbox") 
{
    game= "Tropico 6";
}
else if (typeInput=="Strategy" && features== "Cooperative Play" && platforms=="xbox") 
{
    game= "Age of Empires IV";
}
else if (typeInput=="Strategy" && features== "PvP" && platforms=="xbox") 
{
    game= "Deep Rock Galactic";
}
else if (typeInput=="Strategy" && features== "Open World" && platforms=="xbox")
{
    game= "Battlefield V";
}
else if (typeInput=="Strategy" && features== "Survial Mechanics" && platforms=="xbox")
{
    game= "Conan Exiles"
}
else if (typeInput=="Strategy" && features== 0 && platforms=="Nintendo")
{
    game= "Mario + Rabbids Sparks of Hope";
}
else if (typeInput=="Strategy" && features== 1 && platforms=="Nintendo") 
{
    game= "Advance Wars 1+2: Re-Boot Camp";
}
else if (typeInput=="Strategy" && features== "Cooperative Play" && platforms=="Nintendo") 
{
    game= "Worms Rumble";
}
else if (typeInput=="Strategy" && features== "PvP" && platforms=="Nintendo") 
{
    game= "Diablo III: Eternal Collection";
}
else if (typeInput=="Strategy" && features== "Open World" && platforms=="Nintendo")
{
    game= "Hearthstone";
}
else if (typeInput=="Strategy" && features== "Survial Mechanics" && platforms=="Nintendo")
{
    game= "Minecraft"
}
else if (typeInput=="Strategy" && features== 0 && platforms=="Mobile")
{
    game= "Clash of Clans";
}
else if (typeInput=="Strategy" && features== 1 && platforms=="Mobile") 
{
    game= "Plague Inc";
}
else if (typeInput=="Strategy" && features== "Cooperative Play" && platforms=="Mobile") 
{
    game= "Rise of Kingdoms";
}
else if (typeInput=="Strategy" && features== "PvP" && platforms=="Mobile") 
{
    game= "Lords Mobile";
}
else if (typeInput=="Strategy" && features== "Open World" && platforms=="Mobile")
{
    game= "Star Wars: Galaxy of Heroes";
}
else if (typeInput=="Strategy" && features== "Survial Mechanics" && platforms=="Mobile")
{
    game= "Last Day on Earth: Survival"
}
else if (typeInput=="Strategy" && features== 0 && platforms=="PlayStatio")
{
    game= "Total War: Three Kingdoms";
}
else if (typeInput=="Strategy" && features== 1 && platforms=="PlayStatio") 
{
    game= "Civilization VI";
}
else if (typeInput=="Strategy" && features== "Cooperative Play" && platforms=="PlayStatio") 
{
    game= "Age of Empires IV";
}
else if (typeInput=="Strategy" && features== "PvP" && platforms=="PlayStatio") 
{
    game= "Deep Rock Galactic";
}
else if (typeInput=="Strategy" && features== "Open World" && platforms=="PlayStatio")
{
    game= "StarCraft II";
}
else if (typeInput=="Strategy" && features== "Survial Mechanics" && platforms=="PlayStatio")
{
    game= "ARK: Survival Evolved"
}

//Sports
//use those variables and some contitionals to determine what the price of the ticket should be
//If the typeInput is "Sports" and the features is "Single-player" & "Multiplayer" & "Cooperative Play" & "PvP" & "Open World" & "Survial Mechanics" 
// and is the platforms "PC" & "xbox" & "Nintendo" & "Mobile" & "PlayStation" then the game generator 
// will provide a game for the player
else if (typeInput=="Sports" && features== 0 && platforms=="PC")
{
    game= "Rocket League";
}
else if (typeInput=="Sports" && features== 1 && platforms=="PC") 
{
    game= "FIFA 23";
}
else if (typeInput=="Sports" && features== "Cooperative Play" && platforms=="PC") 
{
    game= "NBA 2K23";
}
else if (typeInput=="Sports" && features== "PvP" && platforms=="PC") 
{
    game= "WWE 2K Battlegrounds";
}
else if (typeInput=="Sports" && features== "Open World" && platforms=="PC")
{
    game= "Madden NFL 23";
}
else if (typeInput=="Sports" && features== "Survial Mechanics" && platforms=="PC")
{
    game= "Riders Republic"
}
else if (typeInput=="Sports" && features== 0 && platforms=="xbox")
{
    game= "Golf With Your Friends";
}
else if (typeInput=="Sports" && features== 1 && platforms=="xbox") 
{
    game= "Forza Horizon 5";
}
else if (typeInput=="Sports" && features== "Cooperative Play" && platforms=="xbox") 
{
    game= "DiRT 5";
}
else if (typeInput=="Sports" && features== "PvP" && platforms=="xbox") 
{
    game= "Outward";
}
else if (typeInput=="Sports" && features== "Open World" && platforms=="xbox")
{
    game= "Smite";
}
else if (typeInput=="Sports" && features== "Survial Mechanics" && platforms=="xbox")
{
    game= "The Crew 2"
}
else if (typeInput=="Sports" && features== 0 && platforms=="Nintendo")
{
    game= "Nintendo Switch Sports";
}
else if (typeInput=="Sports" && features== 1 && platforms=="Nintendo") 
{
    game= "Mario Golf: Super Rush";
}
else if (typeInput=="Sports" && features== "Cooperative Play" && platforms=="Nintendo") 
{
    game= "Rocket League5";
}
else if (typeInput=="Sports" && features== "PvP" && platforms=="Nintendo") 
{
    game= "Overcooked! 2";
}
else if (typeInput=="Sports" && features== "Open World" && platforms=="Nintendo")
{
    game= "Splatoon 3";
}
else if (typeInput=="Sports" && features== "Survial Mechanics" && platforms=="Nintendo")
{
    game= "The Legend of Zelda: Breath of the Wild"
}
else if (typeInput=="Sports" && features== 0 && platforms=="Mobile")
{
    game= "FIFA Mobile";
}
else if (typeInput=="Sports" && features== 1 && platforms=="Mobile") 
{
    game= "WWE SuperCard";
}
else if (typeInput=="Sports" && features== "Cooperative Play" && platforms=="Mobile") 
{
    game= "Basketball Stars";
}
else if (typeInput=="Sports" && features== "PvP" && platforms=="Mobile") 
{
    game= "Ultimate Tennis";
}
else if (typeInput=="Sports" && features== "Open World" && platforms=="Mobile")
{
    game= "8 Ball Pool";
}
else if (typeInput=="Sports" && features== "Survial Mechanics" && platforms=="Mobile")
{
    game= "Soccer Royale"
}
else if (typeInput=="Sports" && features== 0 && platforms=="PlayStation")
{
    game= "FIFA 23";
}
else if (typeInput=="Sports" && features== 1 && platforms=="PlayStation") 
{
    game= "Gran Turismo 7"
}
else if (typeInput=="Sports" && features== "Cooperative Play" && platforms=="PlayStation") 
{
    game= "Rocket League";
}
else if (typeInput=="Sports" && features== "PvP" && platforms=="PlayStation") 
{
    game= "NBA 2K22";
}
else if (typeInput=="Sports" && features== "Open World" && platforms=="PlayStation")
{
    game= "Madden NFL 23";
}
else if (typeInput=="Sports" && features== "Survial Mechanics" && platforms=="PlayStation")
{
    game= "Riders Republic"
}

//Puzzle
//use those variables and some contitionals to determine what the price of the ticket should be
//If the typeInput is "Puzzle" and the features is "Single-player" & "Multiplayer" & "Cooperative Play" & "PvP" & "Open World" & "Survial Mechanics" 
// and is the platforms "PC" & "xbox" & "Nintendo" & "Mobile" & "PlayStation" then the game generator 
// will provide a game for the player
else if (typeInput=="Puzzle" && features== 0 && platforms=="PC")
{
    game= "The Talos Principle";
}
else if (typeInput=="Puzzle" && features== 1 && platforms=="PC") 
{
    game= "Portal 2"
}
else if (typeInput=="Puzzle" && features== "Cooperative Play" && platforms=="PC") 
{
    game= "Keep Talking and Nobody Explodes";
}
else if (typeInput=="Puzzle" && features== "PvP" && platforms=="PC") 
{
    game= "We Were Here";
}
else if (typeInput=="Puzzle" && features== "Open World" && platforms=="PC")
{
    game= "Tetris 99";
}
else if (typeInput=="Puzzle" && features== "Survial Mechanics" && platforms=="PC")
{
    game= "The Witness"
}
else if (typeInput=="Puzzle" && features== 0 && platforms=="xbox")
{
    game= "Superliminal";
}
else if (typeInput=="Puzzle" && features== 1 && platforms=="xbox") 
{
    game= "The Room"
}
else if (typeInput=="Puzzle" && features== "Cooperative Play" && platforms=="xbox") 
{
    game= "Codenames";
}
else if (typeInput=="Puzzle" && features== "PvP" && platforms=="xbox") 
{
    game= "Unravel Two";
}
else if (typeInput=="Puzzle" && features== "Open World" && platforms=="xbox")
{
    game= "BombSquad";
}
else if (typeInput=="Puzzle" && features== "Survial Mechanics" && platforms=="xbox")
{
    game= "No Mans Sky"
}
else if (typeInput=="Puzzle" && features== 0 && platforms=="Nintendo")
{
    game= "Labo VR Kit";
}
else if (typeInput=="Puzzle" && features== 1 && platforms=="Nintendo") 
{
    game= "The Room"
}
else if (typeInput=="Puzzle" && features== "Cooperative Play" && platforms=="Nintendo") 
{
    game= "Snipperclips: Cut it out, together!";
}
else if (typeInput=="Puzzle" && features== "PvP" && platforms=="Nintendo") 
{
    game= "We Were Here Together";
}
else if (typeInput=="Puzzle" && features== "Open World" && platforms=="Nintendo")
{
    game= "Tricky Towers";
}
else if (typeInput=="Puzzle" && features== "Survial Mechanics" && platforms=="Nintendo")
{
    game= "Minecraft"
}
else if (typeInput=="Puzzle" && features== 0 && platforms=="Mobile")
{
    game= "Cut the Rope";
}
else if (typeInput=="Puzzle" && features== 1 && platforms=="Mobile") 
{
    game= "The Room"
}
else if (typeInput=="Puzzle" && features== "Cooperative Play" && platforms=="Mobile") 
{
    game= "Bad Piggies";
}
else if (typeInput=="Puzzle" && features== "PvP" && platforms=="Mobile") 
{
    game= "Tandem: A Tale of Shadows";
}
else if (typeInput=="Puzzle" && features== "Open World" && platforms=="Mobile")
{
    game= "Tic Tac Toes";
}
else if (typeInput=="Puzzle" && features== "Survial Mechanics" && platforms=="Mobile")
{
    game= "Terraria"
}
else if (typeInput=="Puzzle" && features== 0 && platforms=="PlayStation")
{
    game= "Portal 2";
}
else if (typeInput=="Puzzle" && features== 1 && platforms=="PlayStation") 
{
    game= "The Witness"
}
else if (typeInput=="Puzzle" && features== "Cooperative Play" && platforms=="PlayStation") 
{
    game= "Overcooked! 2";
}
else if (typeInput=="Puzzle" && features== "PvP" && platforms=="PlayStation") 
{
    game= "We Were Here";
}
else if (typeInput=="Puzzle" && features== "Open World" && platforms=="PlayStation")
{
    game= "Tetris 99";
}
else if (typeInput=="Puzzle" && features== "Survial Mechanics" && platforms=="PlayStation")
{
    game= "The Talos Principle"
}

//Lastly, set the results to display on the screen. 
return "game:"+ game
}

function showResults(){
    document.getElementById("output").innerHTML = getGame( document.getElementById('type').value,document.getElementById('features').value, document.getElementById('platforms').value )
}

var likes = 0
function increaseLikes(){
  likes = likes+1;
  console.log(likes)

 document.getElementById("likes").innerHTML = likes;
  
}

function decreaseLikes(){
  likes = likes-1
  console.log(likes)
   document.getElementById("likes").innerHTML = likes;
  
}
