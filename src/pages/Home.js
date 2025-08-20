import { isEmpty } from "lodash";
import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { Button, Modal } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import Aboutus from "../components/staticContent/Aboutus";
import GeneralTerms from "../components/staticContent/GeneralTerms";
import Kyc from "../components/staticContent/Kyc";
import PrivacyPolicy from "../components/staticContent/PrivacyPolicy";
import RulesRegulation from "../components/staticContent/RulesRegulation";
import ResponsibleGaming from "../components/staticContent/ResponsibleGaming";
import AuthProvider from "../context/AuthContext";
import { apiGet } from "../Utils/apiFetch";
import apiPath from "../Utils/apiPath";
import obj from "../Utils/helpers";
import Slider from "react-slick";

function Home() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
  };

  let {
    open,
    setOpen,
    content,
    slug,
    setSlug,
    handleContentToggle,
    launchCasino,
  } = useContext(AuthProvider);

  const [inplayCountData, setInplayCountData] = useState({});

  const navigate = useNavigate();
  let { user,launchEGTCasino ,setLoader,launchGis} =
    useContext(AuthProvider);

  const inPlayCount = async () => {
    setLoader(true);
    const { status, data: response_users } = await apiGet(apiPath.inPlayCount);
    if (status === 200) {
      if (response_users.success) {
        if (response_users.results) {
          setInplayCountData(response_users.results);
          setLoader(false);
        }
      }
    }
  };
  // useEffect(() => {
  //   if (isLoged) {
  //     window.location.reload();
  //     setIsLoged(false);
  //   }
  // }, [isLoged]);
  useEffect(() => {
    inPlayCount();
  }, []);
  return (
    <div>
      <div className="promo-viewport">
      <Slider {...settings}>
          <div>
            <img
              src={
                process.env.REACT_APP_MOBILE_URL + "/assets/images/home/kv-betgames-9livegames-m.png"
              }
              style={{ width: "100%" }}
              alt=""
            />
          </div>
         
        </Slider>
      </div>
      <div id="page">
        <div className="mian-wrap">
      
        <div className="gamehall">
            <a href="#" neua="InPlay Banner">
              <dl className="entrance-title">
                <dt>Sports</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <dl
                id="onLiveBoard"
                onClick={() => navigate("/inplay")}
                className="on_live"
              >
                <dt>
                  <p className="live_icon">
                    <span></span> LIVE
                  </p>
                </dt>

                <dd id="onLiveCount_CRICKET">
                  <p>Cricket</p>
                  <span id="count">
                    {inplayCountData?.cricketInplayCount || 0}
                  </span>
                </dd>

                <dd id="onLiveCount_SOCCER">
                  <p>Soccer</p>
                  <span id="count">
                    {inplayCountData?.soccerInplayCount || 0}
                  </span>
                </dd>

                {/* <dd id="onLiveCount_E_SOCCER">
                  <p>E-Soccer</p>
                  <span id="count">
                    {inplayCountData?.soccerInplayCount || 0}
                  </span>
                </dd> */}

                <dd id="onLiveCount_TENNIS">
                  <p>Tennis</p>
                  <span id="count">
                    {inplayCountData?.tennisInplayCount || 0}
                  </span>
                </dd>
              </dl>
              <Link to="/inplay">
                <img
                  src={
                    process.env.REACT_APP_MOBILE_URL +
                    "/assets/images/home/banner-sports.webp"
                  }
                  alt=""
                />
              </Link>
            </a>

            <a
              className="entrance"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "SABA",
                    gameType: "VIRTUAL",
                    casinoType: "SABA-VIRTUAL-001",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
            >
              <dl className="entrance-title">
                <dt>Virtual Cricket</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/newsportbook.webp"
                }
                alt=""
              />
            </a>

            <a
              className=""
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "SEXYBCRT",
                    gameType: "",
                    casinoType: "",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="Sicbo Banner"
            >
              <dl className="entrance-title">
                <dt>AE Gaming</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/33.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "JILI",
                    gameType: "",
                    casinoType: "",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
            >
              <dl className="entrance-title">
                <dt>Jili</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/jililobby.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "SEXYBCRT",
                    gameType: "",
                    casinoType: "",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="AEIndia Banner"
            >
              <dl className="entrance-title">
                <dt>Sexy Casino</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL + "/assets/images/home/5.webp"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "",
                    casinoType: "",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="AEIndia Banner"
            >
              <dl className="entrance-title">
                <dt>Kingmaker</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/kingmaker.webp"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchGis({
                    gameid:"9d9b5b34389337d4e43568b4ba2d56be97de447a"
                  });
                }
              }}
              neua="AEIndia Banner"
            >
              <dl className="entrance-title">
                <dt>Aviatrix</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/Aviator-Aviatrix-avaitrix.jpg"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchGis({
                    gameid:"5b1b299bf4f04b9f84643730a882e682"
                  });
                }
              }}
              neua="AEIndia Banner"
            >
              <dl className="entrance-title">
                <dt>Aviator</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/Aviator-Aviator-aviator.png"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-055",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="AEIndia Banner"
            >
              <dl className="entrance-title">
                <dt>Virtual Hound Racing</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/virtual-hound-racing.png"
                }
                alt=""
              />
            </a>

            <a
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "HORSEBOOK",
                    gameType: "",
                    casinoType: "",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              className="entrance-half"
              href="javascript:void(0)"
              neua="7Mojos Banner"
            >
              <dl className="entrance-title">
                <dt>Horse Racing</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/horse-racing.gif"
                }
                alt=""
                height="150px"
              />
            </a>
            <a
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "RT",
                    gameType: "",
                    casinoType: "",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              className="entrance-half"
              href="javascript:void(0)"
              neua="7Mojos Banner"
            >
              <dl className="entrance-title">
                <dt>CQ9 Slot</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/fc-slot.webp"
                }
                alt=""
                height="150px"
              />
            </a>
            <a
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "1",
                    gameType: "",
                    casinoType: "",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              className="entrance-half"
              href="javascript:void(0)"
              neua="7Mojos Banner"
            >
              <dl className="entrance-title">
                <dt>Live Casino</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/diamondcasino.webp"
                }
                alt=""
                height="150px"
              />
            </a>
            <a
              className="entrance"
                href="javascript:void(0)"
                onClick={() => {
                  if (!isEmpty(user)) {
                    
                    launchEGTCasino({
                      platForm: "178",
                      gameType: "1",
                      casinoType: "LIVE CASINO",
                    });
                  } else {
                    navigate("/Mlogin");
                  }
                }}
              >
              <dl className="entrance-title">
                <dt>Royal Gaming</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/newking.webp"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "203",
                    gameType: "1",
                    casinoType: "LIVE CASINO",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="Blackjack Banner"
            >
              <dl className="entrance-title">
                <dt>Ezugi Casino</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL + "/assets/images/home/6.webp"
                }
                alt=""
                height="115px"
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "1006",
                    gameType: "1",
                    casinoType: "LIVE CASINO",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="Casino Banner"
            >
              <dl className="entrance-title">
                <dt>Evolution</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL + "/assets/images/home/evolution.webp"
                }
                alt=""
              />
            </a>

            <a
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "SPADE",
                    gameType: "",
                    casinoType: "",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              className="entrance-half"
              href="javascript:void(0)"
              neua="7Mojos Banner"
            >
              <dl className="entrance-title">
                <dt>Spade Gaming</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/spade.webp"
                }
                alt=""
                height="150px"
              />
            </a>

            <a
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "1006",
                    gameType: "1",
                    casinoType: "LIVE CASINO",
                    gameid:"SuperSicBo000001"
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              className="entrance-half"
              href="javascript:void(0)"
              neua="7Mojos Banner"
            >
              <dl className="entrance-title">
                <dt>Super Sicbo</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/super-sicbo.jpg"
                }
                alt=""
                height="150px"
              />
            </a>

            <a
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "206",
                    gameType: "2",
                    casinoType: "EVOPLAY",
                    gameid:"110132"

                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              className="entrance-half"
              href="javascript:void(0)"
              neua="7Mojos Banner"
            >
              <dl className="entrance-title">
                <dt>Bonanza Wheel</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/bonanza-wheel.png"
                }
                alt=""
                height="150px"
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "PP",
                    gameType: "LIVE",
                    casinoType: "PP-LIVE-001",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="ROYAL Banner"
            >
              <dl className="entrance-title">
                <dt>Pragmatic Play</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL + "/assets/images/home/pragmatic-play.png"
                }
                alt=""
                height="115px"
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-038",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
            >
              <dl className="entrance-title">
                <dt>Blackjack</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/23.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "SEXYBCRT",
                    gameType: "LIVE",
                    casinoType: "MX-LIVE-007",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Sicbo</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/sicbo.webp"
                }
                alt=""
              />
            </a>

            <a
              className=""
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "LUDO",
                    gameType: "TABLE",
                    casinoType: "LUDO-TABLE-001",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Ludo</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/ludo.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-028",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
            >
              <dl className="entrance-title">
                <dt>7 Up 7 Down</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/15.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-032",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="Rummy Banner"
            >
              <dl className="entrance-title">
                <dt>Andar Bahar</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/25.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-039",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="32Cards Banner"
            >
              <dl className="entrance-title">
                <dt>32 Cards</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/24.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-042",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="32Cards Banner"
            >
              <dl className="entrance-title">
                <dt>Minesweeper</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/mine.webp"
                }
                alt=""
              />
            </a>

            <a
              className=""
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "SV388",
                    gameType: "LIVE",
                    casinoType: "SV-LIVE-001",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              neua="32Cards Banner"
            >
              <dl className="entrance-title">
                <dt>Cock Fight</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/cock.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-041",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="Sicbo Banner"
            >
              <dl className="entrance-title">
                <dt>Rocket Cash</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/14.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-058",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="Sicbo Banner"
            >
              <dl className="entrance-title">
                <dt>Treadmill Racing</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/treadmill-racing.png"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-036",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="Sicbo Banner"
            >
              <dl className="entrance-title">
                <dt>Coin Toss</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/32.webp"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {

                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-043",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="7Up7Down Banner"
            >
              <dl className="entrance-title">
                <dt>Bonus Dice</dt>
                <dd>Play Now</dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/dice.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {

                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-037",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="CoinToss Banner"
            >
              <dl className="entrance-title">
                <dt>Cards Hilo</dt>
                <dd>Play Now</dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/hl.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {

                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-042",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="TeenPatti Banner"
            >
              <dl className="entrance-title">
                <dt>Minesweeper</dt>
                <dd>Play Now</dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/mine.webp"
                }
                alt=""
              />
            </a>

            {/* <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {

                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-030",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="KingMaker Banner"
            >
              <dl className="entrance-title">
                <dt>Jhandi Munda</dt>
                <dd>Play Now</dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/munda.webp"
                }
                alt=""
              />
            </a> */}

            <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {

                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-017",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="KingMaker Banner"
            >
              <dl className="entrance-title">
                <dt>Tai Xiu</dt>
                <dd>Play Now</dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/taixiu.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {

                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-009",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="Binary Banner"
            >
              <dl className="entrance-title">
                <dt>Thai</dt>
                <dd>Play Now</dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/thai.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {

                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-020",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Bai Cao</dt>
                <dd>Play Now</dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/baicao.webp"
                }
                alt=""
              />
            </a>

            {/* new-phase */}

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {

                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-035",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Bola Golek</dt>
                <dd>Play Now</dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/bola.webp"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "JILI",
                    gameType: "TABLE",
                    casinoType: "JILI-TABLE-001",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="Sicbo Banner"
            >
              <dl className="entrance-title">
                <dt>Teen Patti</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/banner-teenpatti-half.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-022",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
            >
              <dl className="entrance-title">
                <dt>Card Matka</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/22.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-021",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
            >
              <dl className="entrance-title">
                <dt>Number Matka</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/21.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
               onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "203",
                    gameType: "1",
                    casinoType: "EZUGI",
                    gameid:"120073"

                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>French Roulette</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/29.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "203",
                    gameType: "1",
                    casinoType: "EZUGI",
                    gameid:"120062"

                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Texas Poker</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/texasholdempoker.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "206",
                    gameType: "2",
                    casinoType: "EVOPLAY",
                    gameid:"110124"

                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Roll to Luck</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/36.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-027",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>E. Roulette</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/28.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "PT",
                    gameType: "TABLE",
                    casinoType: "PT-LIVE-021",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>A. Roulette</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/americanroulette.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "206",
                    gameType: "2",
                    casinoType: "EVOPLAY",
                    gameid:"110017"

                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Reign Dragons</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/reignofdragons.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "206",
                    gameType: "2",
                    casinoType: "EVOPLAY",
                    gameid:"110087"

                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Megic Wheel</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/magicwheel.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "206",
                    gameType: "2",
                    casinoType: "EVOPLAY",
                    gameid:"110097"

                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >

              <dl className="entrance-title">
                <dt>Mafia Syndicate</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/mafia.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "PP",
                    gameType: "LIVE",
                    casinoType: "PP-LIVE-044",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Crazy Bonanza</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/crazy-bonanza.png"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "1006",
                    gameType: "1",
                    casinoType: "LIVE CASINO",
                    gameid:"CrazyTime0000001"

                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Crazy Time</dt>
                <dd> <span>Play Now</span></dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/pcrazytime.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "1006",
                    gameType: "1",
                    casinoType: "LIVE CASINO",
                    gameid:"dealnodeal000001"
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Deal</dt>
                <dd> <span>Play Now</span></dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/pdealornodeal.webp"
                }
                alt=""
              />
            </a> 

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "1006",
                    gameType: "1",
                    casinoType: "LIVE CASINO",
                    gameid:"MOWDream00000001"
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Catcher</dt>
                <dd> <span>Play Now</span></dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/pdreamcatcher.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "1006",
                    gameType: "1",
                    casinoType: "LIVE CASINO",
                    gameid:"RngMegaBall00001"
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Mega Ball</dt>
                <dd> <span>Play Now</span></dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/pmegaball.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "1006",
                    gameType: "1",
                    casinoType: "LIVE CASINO",
                    gameid:"Monopoly00000001"
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Mono Poly</dt>
                <dd> <span>Play Now</span></dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/pmonopoly.webp"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "PP",
                    gameType: "LIVE",
                    casinoType: "PP-LIVE-039",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Mega Roulette</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/pmegaroll.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "PP",
                    gameType: "LIVE",
                    casinoType: "PP-LIVE-025",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Mega Sicbo</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/pmegasicbo.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "PP",
                    gameType: "LIVE",
                    casinoType: "PP-LIVE-038",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Mega Wheel</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/39.webp"
                }
                alt=""
              />
            </a>

            <a
              className="entrance-half"
              id="pokerLoginBtn"
              neua="Bpoker Banner"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "KINGMAKER",
                    gameType: "TABLE",
                    casinoType: "KM-TABLE-011",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
            >
              <dl className="entrance-title">
                <dt>Dragon Tiger</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/31.webp"
                }
                alt=""
              />
            </a>
            <a
              className="entrance-half"
              href="javascript:void(0)"
              onClick={() => {
                if (!isEmpty(user)) {
                  launchEGTCasino({
                    platForm: "206",
                    gameType: "2",
                    casinoType: "EVOPLAY",

                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
            >
              <dl className="entrance-title">
                <dt>Evo Play</dt>
                <dd>Play Now</dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/evo-play.webp"
                }
                alt=""
              />
            </a>
            
            <a
              className=""
              onClick={() => {
                if (!isEmpty(user)) {
                  launchCasino({
                    platForm: "JDB",
                    gameType: "",
                    casinoType: "",
                  });
                } else {
                  navigate("/Mlogin");
                }
              }}
              href="javascript:void(0)"
              neua="Sicbo Banner"
            >
              <dl className="entrance-title">
                <dt>Slot Games</dt>
                <dd>
                  <span>Play Now</span>
                </dd>
              </dl>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/slot-gamesgif.gif"
                }
                alt=""
              />
            </a>
          </div>

          <div id="supportWrap" className="support-wrap mb-0 pb-0">
            <div className="support-service">
              <a
                id="support_whatsapp"
                href="javascript:void(0)"
                onClick={() => setOpen(true)}
                className={open ? "support-whatsapp" : "support-whatsapp"}
              // className="support-whatsapp open"
              >
                <img
                  src={
                    process.env.REACT_APP_MOBILE_URL +
                    "/assets/images/home/transparent.gif"
                  }
                  title="WhatsApp"
                  alt=""
                />
              </a>
              <a
                id="support_facebook"
                href="javascript:void(0)"
                onClick={() => setOpen(false)}
                className={open ? "support-fb" : "support-fb open"}
              >
                <img
                  src={
                    process.env.REACT_APP_MOBILE_URL +
                    "/assets/images/home/transparent.gif"
                  }
                  title="Facebook"
                  alt=""
                />
              </a>
            </div>

            <div class="support-info">
              {open ? (
                <div id="supportDetail_whatsapp" class="support-detail open">
                  {/* <a href="javascript:void(0)">
                    <span>+0000000000</span>
                  </a>

                  <a href="javascript:void(0)">
                    <span>+0000000000</span>
                  </a> */}
                </div>
              ) : (
                <div id="supportDetail_facebook" class="support-detail">
                  {/* <a href="https://www.facebook.com/groups/9exchenge">
                    <span>www.facebook.com/groups/9exchenge</span>
                  </a> */}
                </div>
              )}
            </div>
          </div>

          {/* <div className="support-wrap extend-support">
            <div className="extend-btn">
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/transparent.gif"
                }
                title="customer"
                className="support-customer"
              />
              <a href="#">Customer support1</a>

              <a href="#" className="split-line">
                support2
              </a>
            </div>


            <div className="extend-btn">
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/transparent.gif"
                }
                title="WhatsApp"
                className="support-whatsapp"
              />
              <a
                href="https://api.whatsapp.com/send?phone=918607485952"
                target="_blank"
                className="split-line"
              >
                +918607485952
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=918607485952"
                target="_blank"
                className="split-line"
              >
                +918607485952
              </a>
            </div>

            <div className="extend-btn">
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/transparent.gif"
                }
                title="Telegram"
                className="support-telegram"
              />
              <a href="#">skyexchange001</a>

              <a href="#" className="split-line">
                skyexchange002
              </a>
            </div>

            <div className="support-social">
              <div className="social-btn">
                <img
                  src={
                    process.env.REACT_APP_MOBILE_URL +
                    "/assets/images/home/transparent.gif"
                  }
                  title="Skype"
                  className="support-skype"
                />
                <a href="#">Skype</a>
              </div>
              <div className="social-btn">
                <img
                  src={
                    process.env.REACT_APP_MOBILE_URL +
                    "/assets/images/home/transparent.gif"
                  }
                  title="Email"
                  className="support-mail"
                />
                <a href="#">Email</a>
              </div>
              <div className="social-btn">
                <img
                  src={
                    process.env.REACT_APP_MOBILE_URL +
                    "/assets/images/home/transparent.gif"
                  }
                  title="Instagram"
                  className="support-ig"
                />
                <a href="#" className="ui-link">
                  Instagram
                </a>
              </div>
            </div>
          </div> */}

          <ul className="policy-link">
            <li>
              <Link
                to="javascript:void(0)"
                onClick={() => {
                  handleContentToggle();
                  setSlug("about");
                }}
              >
                About us
              </Link>
            </li>

            <li>
              <Link
                to="javascript:void(0)"
                onClick={() => {
                  handleContentToggle();
                  setSlug("term");
                }}
              >
                Terms and Conditions
              </Link>
            </li>

            <li>
              <Link
                to="javascript:void(0)"
                onClick={() => {
                  handleContentToggle();
                  setSlug("kyc");
                }}
              >
                KYC
              </Link>
            </li>

            <li>
              <Link
                to="javascript:void(0)"
                onClick={() => {
                  handleContentToggle();
                  setSlug("privacy");
                }}
              >
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link
                to="javascript:void(0)"
                onClick={() => {
                  handleContentToggle();
                  setSlug("rules");
                }}
              >
                Rules and Regulations
              </Link>
            </li>

            <li>
              <Link
                to="javascript:void(0)"
                onClick={() => {
                  handleContentToggle();
                  setSlug("responsible");
                }}
              >
                Responsible Gaming
              </Link>
            </li>
            {/* <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Self-Exclusion Policy</a>
            </li>
            <li>
              <a href="#">Underage Policy</a>
            </li> */}
          </ul>

          {/* static-content */}

          {content && (
            <div className="frame-wrap">
              <div className="news-wrap news-wrap-frame">
                {slug === "about" && <Aboutus />}
                {slug === "term" && <GeneralTerms />}
                {slug === "kyc" && <Kyc />}
                {slug === "privacy" && <PrivacyPolicy />}
                {slug === "rules" && <RulesRegulation />}
                {slug === "responsible" && <ResponsibleGaming />}

                <footer>
                  <Link
                    to="#"
                    className="btn-send"
                    onClick={() => {
                      handleContentToggle();
                      setSlug("");
                    }}
                  >
                    CLOSE
                  </Link>
                </footer>
              </div>
            </div>
          )}

          {/* static-content */}

          <div className="extra-wrap">
            <div
              id="powerWrap"
              className="power-wrap-b"
              style={{ display: "block" }}
            >
              <span>Powered by</span>
              <img
                src={
                  process.env.REACT_APP_MOBILE_URL +
                  "/assets/images/home/transparent.gif"
                }
              />
            </div>

            {/* <div className="appdl-link-android" style={{ display: "block" }}>
              <a href="#">
                <img
                  src={
                    process.env.REACT_APP_MOBILE_URL +
                    "/assets/images/home/btn-appdl-android.png"
                  }
                  alt=""
                />
              </a>
              <p>v1.11 - 2022-03-23 - 3.1MB</p>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
