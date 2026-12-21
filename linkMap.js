var linkMap={
    root:"clock accordian accordianimg addcartanimate border-gradient icon colorDisplay desktop clock2 clock3 clock4 clock5 clock6 chartbox chatbox chatapp binaryconverter circlescatter circleLoading crud foodcar stickychat twocardimg slider slicedtext sentenceenhance searchableselecet scrollbar rotatinggallery relaxer qrcode particles nousetorch net mobileonthouch mirrorworld messagelove menubarnew mangatodo hoverbtn heught headntail gyrooo gymtimer flowbtn waifu waifu2 waifu3 waifu4 waifu5 waifu6 waifu7".split(" "),
    cssComponents:"3dphoto allgradients alltransform checkNeumorphic circle geenrator circle geenrator2 colorandinverse colorcheck colortransition dynamicgradient filterphoto generatecolor patternGenerator rgbgenerator".split(" "),
apiTry:  "animeFActs animeQoute animesearch Dnd hogwarts fannas digimon deckofcard morse and skew photooapi moviesearch waifu keyframe keyframe copy randomanime weatherapi ytsapi".split(" "),
"simple Projects JS":"bigsuricon ckhra crmtry glasseffect imagetext jsontohtml meshfill morsecode multipartTOJson neumorphicbtn papertext shadowtext shadowtext2 spr stopwatch TicTacToe".split(" "),
"toolbabr-ext":"popup toolbar".split(" "),
"saman-ext":"popup ".split(" "),
"kudo-ext":"popup ".split(" "),
  }
let listsofLinks=Object.entries(linkMap).map(x=> x[1].map(y=> x[0]+'_'+y+'|'+(x[0]=='root'?'./'+y:'./'+x[0]+'/'+y)))
let listsofLinks2=[]
listsofLinks.forEach(x=>listsofLinks2.push(...x))
