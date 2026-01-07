import { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Transactions from "./Transactions";
import StatCard from "../../components/Screen/UserPanel/StatCard";
import EarningsChart from "../../components/Screen/UserPanel/EarningsChart";
import ProfileCard from "../../components/Screen/UserPanel/ProfileCard";
import { getIncomeTotal, getTransactionHistory } from "../../api/auth.api";
import { setLoading } from "../../redux/slices/loadingSlice";
import { toast } from "react-toastify";
import {
  getIncomeTotalForAdmin,
  getIncomeTotalForAdminIncome,
  getTransactionHistoryForAdmin,
} from "../../api/admin.api";
import {
  AuthenticatedAdminRouters,
  AuthenticatedUserRouters,
} from "../../constants/routes";
import aiTradeBg from "../../assets/Landing/ai-trade.jpg";
import UserActivityProgress from "../../components/Screen/UserPanel/UserActivityProgress";
import { Bot, TrendingUp } from "lucide-react";

const Dashboard1 = () => {
  
  const [transactionHistory, setTransactionHistory] = useState(null);
  const role = useSelector((state) => state?.isLoggedUser?.role);
  const access = localStorage.getItem("access");
  console.log(access, "access");
  // const role = "ADMIN";

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fetchTransactionHistory = async () => {
    try {
      dispatch(setLoading(true));
      if (role === "USER") {
        const response = await getTransactionHistory();
        setTransactionHistory(response?.data);
      } else if (role === "ADMIN") {
        const response = await getTransactionHistoryForAdmin();
        setTransactionHistory(response?.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(setLoading(false));
    }
  };
  useEffect(() => {
    fetchTransactionHistory();
  }, [role]);

  const [totalIncome, setTotalIncome] = useState(null);
  
  const [spin, setSpin] = useState(1);
  const btcMiningRef = useRef(null);

useEffect(() => {
  if (totalIncome?.currentPhase) {
    setSpin(totalIncome.currentPhase);
  }
}, [totalIncome]);

  useEffect(() => {
    const fetchIncomeTotal = async () => {
      try {
        dispatch(setLoading(true));
        if (role === "USER" ) {
          const userResponse = await getIncomeTotal();
          setTotalIncome(userResponse?.data);
        } else {
          const userResponse = await getIncomeTotalForAdminIncome();
          setTotalIncome(userResponse?.data);
          const response = await getIncomeTotalForAdmin();
          setTotalIncome(response);
        }
      } catch (err) {
        console.log("err", err);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchIncomeTotal();
  }, [dispatch, access, role]);

  const revenueOverview = [

    {
      title: "Total Downline Users",
      value: `${Number(totalIncome?.totalDownlineUsers ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/user-group-woman-woman--v3.png",
      path: AuthenticatedUserRouters.MY_TEAM,
    },
    {
      title: "Today Trading Income",
      value: `$ ${Number(totalIncome?.todayTrading ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money.png",
      path: AuthenticatedUserRouters.TRADING_INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total Level Income",
      value: `$ ${Number(totalIncome?.totalLevel ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/bar-chart.png",
      path: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY,
    },
    {
      title: "Total Investment",
      value: `$ ${Number(totalIncome?.totalInvestment ?? totalIncome?.totalTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/exchange.png",
      path: AuthenticatedUserRouters.INVESTMENT_HISTORY,
    },
    {
      title: "Total Team Transaction",
      value: `$ ${Number(totalIncome?.totalTeamTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/pulsar-gradient/48/refund-2.png",
      path: AuthenticatedUserRouters.TRANSACTIONS,
    },
    {
      title: "Today Withdrawals",
      value: `$ ${Number(totalIncome?.todayWithdraw ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/isometric/50/card-in-use.png",
      path: AuthenticatedUserRouters.WITHDRAWAL_HISTORY,
      data: "today",
    },
    {
      title: "Total Income",
      value: `$ ${Number(totalIncome?.totalIncome ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/stack-of-coins.png",
      path: AuthenticatedUserRouters.INCOME_HISTORY,
    },
    {
      title: "Today Income",
      value: `$ ${Number(totalIncome?.todayIncome ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money-transfer.png",
      path: AuthenticatedUserRouters.INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Rank & Reward",
      value: `$ ${Number(totalIncome?.totalRankReward ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money-bag.png",
      path: AuthenticatedUserRouters.RANK_REWARD_HISTORY,
    },
    
    // Commented out cards - Not ticked in image
    // {
    //   title: "Active Partners",
    //   value: `${Number(totalIncome?.partnerActive ?? 0)}`,
    //   icon: "https://img.icons8.com/3d-fluency/94/ok.png",
    //   path: AuthenticatedUserRouters.MY_REFERRALS,
    //   data: "active",
    // },
    // {
    //   title: "Inactive Partners",
    //   value: `${Number(totalIncome?.partnerInactive ?? 0)}`,
    //   icon: "https://img.icons8.com/3d-fluency/94/group--v3.png",
    //   path: AuthenticatedUserRouters.MY_REFERRALS,
    //   data: "inactive",
    // },
    // {
    //   title: "Today Level Income",
    //   value: `$ ${Number(totalIncome?.todayLevel ?? 0).toFixed(2)}`,
    //   icon: "https://img.icons8.com/isometric/50/economic-improvement--v1.png",
    //   path: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY,
    //   data: "today",
    // },
    // {
    //   title: "Today Referrals Income",
    //   value: `$ ${Number(totalIncome?.todayReferral ?? 0).toFixed(2)}`,
    //   icon: "https://img.icons8.com/3d-plastilina/69/share--v1.png",
    //   path: AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY,
    //   data: "today",
    // },
    // {
    //   title: "Today Investement",
    //   value: `$ ${Number(totalIncome?.todayTransaction ?? 0).toFixed(2)}`,
    //   icon: "https://img.icons8.com/3d-fluency/94/exchange.png",
    //   path: AuthenticatedUserRouters.INVESTMENT_HISTORY,
    //   data: "today",
    // },
    // {
    //   title: "Today Team Transaction",
    //   value: `$ ${Number(totalIncome?.todayTeamTransaction ?? 0).toFixed(2)}`,
    //   icon: "https://img.icons8.com/pulsar-gradient/48/refund-2.png",
    //   path: AuthenticatedUserRouters.TRANSACTIONS,
    //   data: "today",
    // },
  ];
const dashboardStats = [
  {
    title: "Total Downline Users",
    value: `${Number(totalIncome?.totalDownlineUsers ?? 0)}`,
    icon: "https://img.icons8.com/3d-fluency/94/user-group-woman-woman--v3.png",
    path: AuthenticatedUserRouters.MY_TEAM,
  },
  {
    title: "Today Trading Income",
    value: `$ ${Number(totalIncome?.todayTrading ?? 0).toFixed(2)}`,
    icon: "https://img.icons8.com/3d-fluency/94/money.png",
    path: AuthenticatedUserRouters.TRADING_INCOME_HISTORY,
    data: "today",
  },
  {
    title: "Total Level Income",
    value: `$ ${Number(totalIncome?.totalLevel ?? 0).toFixed(2)}`,
    icon: "https://img.icons8.com/3d-fluency/94/bar-chart.png",
    path: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY,
  },
  {
    title: "Total Investment",
    value: `$ ${Number(
      totalIncome?.totalInvestment ?? totalIncome?.totalTransaction ?? 0
    ).toFixed(2)}`,
    icon: "https://img.icons8.com/3d-fluency/94/exchange.png",
    path: AuthenticatedUserRouters.INVESTMENT_HISTORY,
  },
  {
    title: "Total Team Transaction",
    value: `$ ${Number(totalIncome?.totalTeamTransaction ?? 0).toFixed(2)}`,
    icon: "https://img.icons8.com/pulsar-gradient/48/refund-2.png",
    path: AuthenticatedUserRouters.TRANSACTIONS,
  },
  {
    title: "Today Withdrawals",
    value: `$ ${Number(totalIncome?.todayWithdraw ?? 0).toFixed(2)}`,
    icon: "https://img.icons8.com/isometric/50/card-in-use.png",
    path: AuthenticatedUserRouters.WITHDRAWAL_HISTORY,
    data: "today",
  },
  {
    title: "Total Income",
    value: `$ ${Number(totalIncome?.totalIncome ?? 0).toFixed(2)}`,
    icon: "https://img.icons8.com/3d-fluency/94/stack-of-coins.png",
    path: AuthenticatedUserRouters.INCOME_HISTORY,
  },
  {
    title: "Today Income",
    value: `$ ${Number(totalIncome?.todayIncome ?? 0).toFixed(2)}`,
    icon: "https://img.icons8.com/3d-fluency/94/money-transfer.png",
    path: AuthenticatedUserRouters.INCOME_HISTORY,
    data: "today",
  },
  {
    title: "Rank & Reward",
    value: `$ ${Number(totalIncome?.totalRankReward ?? 0).toFixed(2)}`,
    icon: "https://img.icons8.com/3d-fluency/94/money-bag.png",
    path: AuthenticatedUserRouters.RANK_REWARD_HISTORY,
  },
];

  const cardData = [
    {
      title: "All Users",
      value: `${Number(totalIncome?.users ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group--v2.png",
      path: AuthenticatedAdminRouters.ALL_USERS,
    },
    {
      title: "Active Users",
      value: ` ${Number(totalIncome?.userActive ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group.png",
      path: AuthenticatedAdminRouters.ALL_USERS,
      data: "active",
    },
    {
      title: "Inactive Users",
      value: ` ${Number(totalIncome?.userInactive ?? 0)}`,
      icon: "https://img.icons8.com/3d-fluency/94/group--v4.png",
      path: AuthenticatedAdminRouters.ALL_USERS,
      data: "inactive",
    },
    {
      title: "Today Income",
      value: `$ ${Number(totalIncome?.todayIncome ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/cash-in-hand.png",
      path: AuthenticatedAdminRouters.INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total Income",
      value: `$ ${Number(totalIncome?.totalIncome ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/stack-of-coins.png",
      path: AuthenticatedAdminRouters.INCOME_HISTORY,
    },
    {
      title: "Today Referral Income",
      value: `$ ${Number(totalIncome?.todayReferral ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-plastilina/69/share--v1.png",
      path: AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total Referral Income",
      value: `$ ${Number(totalIncome?.totalReferral ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-plastilina/69/share--v1.png",
      path: AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY,
    },
    {
      title: "Today Withdraw",
      value: `$ ${Number(totalIncome?.todayWithdraw ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/atm.png",
      path: AuthenticatedAdminRouters.APPROVED_WITHDRAWAL_REQUEST,
      data: "today",
    },
    {
      title: "Total Withdraw",
      value: `$ ${Number(totalIncome?.totalWithdraw ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/money-bag.png",
      path: AuthenticatedAdminRouters.APPROVED_WITHDRAWAL_REQUEST,
    },
    {
      title: "Today Level Income",
      value: `$ ${Number(totalIncome?.todayLevel ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/bar-chart.png",
      path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY,
      data: "today",
    },
    {
      title: "Total Level Income",
      value: `$ ${Number(totalIncome?.totalLevel ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/bar-chart.png",
      path: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY,
    },
    {
      title: "Today Transaction",
      value: `$ ${Number(totalIncome?.todayTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/transaction.png",
      path: AuthenticatedAdminRouters.TOTAL_TRANSACTIONS,
      data: "today",
    },
    {
      title: "Total Transaction",
      value: `$ ${Number(totalIncome?.totalTransaction ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/transaction.png",
      path: AuthenticatedAdminRouters.TOTAL_TRANSACTIONS,
    },
    {
      title: "Today Trading",
      value: `$ ${Number(totalIncome?.todayTrading ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/candle-sticks.png",
      path: AuthenticatedAdminRouters.TRADING_LIST,
      data: "today",
    },
    {
      title: "Total Trading",
      value: `$ ${Number(totalIncome?.totalTrading ?? 0).toFixed(2)}`,
      icon: "https://img.icons8.com/3d-fluency/94/candle-sticks.png",
      path: AuthenticatedAdminRouters.TRADING_LIST,
    },
  ];
  const softwareCards = [
  {
    title: "2 Software",
    desc: "Bitmain S19 Pro 100 TH/S Servers",
    calc: "(2*0.0010)=0.0020",
    phase: "1-Phase",
    locked: false,
  },
  {
    title: "4 Software",
    desc: "Bitmain S19 pro 100 th/s servers",
    calc: "(4*0.0015)=0.0060",
    phase: "2-Phase",
    locked: false,
  },
  {
    title: "8 Software",
    desc: "Bitmain S19 pro 100 th/s servers",
    calc: "(8*0.0045)=0.0360",
    phase: "3-Phase",
    locked: true,
  },
  {
    title: "16 Software",
    desc: "Antminers S21+ xp216 th/s",
    calc: "(16*0.027)=0.432",
    phase: "4-Phase",
    locked: true,
  },
  {
    title: "32 Software",
    desc: "Antminers S21+ xp216 th/s",
    calc: "(32*0.324)=10.368",
    phase: "5-Phase",
    locked: true,
  },
  {
    title: "64 Software",
    desc: "Antminers S21+ xp216 th/s",
    calc: "(64*7.776)=497.664",
    phase: "6-Phase",
    locked: true,
  },
];

const BTCMiningSection = ({ value = "0.00001732", progress = 32 }) => {
  return (
    <div className="relative w-full min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-[#050617] to-black px-6">

     
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-600/30 rounded-full blur-[120px]" />

     
      <div className="relative z-10 flex flex-col items-center text-center">


        <h2 className="text-4xl font-extrabold text-white tracking-wide mb-2">
          BTC Mining
        </h2>
        <p className="text-gray-400 mb-12 text-lg">
          24 Hour Mining Cycle
        </p>

        {/* Mining Ring */}
        <div className="relative w-[340px] h-[340px] flex items-center justify-center">

        
          <div className="absolute inset-0 rounded-full blur-2xl bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 opacity-40 animate-pulse" />

       
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(
                #8b5cf6 0%,
                #3b82f6 ${progress}%,
                #1f2937 ${progress}% 100%
              )`,
              mask: "radial-gradient(transparent 64%, black 66%)",
              WebkitMask:
                "radial-gradient(transparent 64%, black 66%)",
            }}
          />

       
          <div className="relative w-[240px] h-[240px] rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-inner flex flex-col items-center justify-center">

            <span className="text-gray-400 text-lg tracking-widest">
              BTC
            </span>
            <span className="text-white text-4xl font-bold mt-2">
              {value}
            </span>

            <span className="mt-4 text-sm text-purple-400 font-medium">
              Mining in Progress
            </span>
          </div>
        </div>

 
        <p className="mt-12 text-gray-500 text-sm max-w-xl">
          {/* Your mining rewards are updated automatically during each
          24-hour cycle based on your active software and hash power. */}
        </p>
      </div>
    </div>
  );
};
const renderCalc = (text) => {
  return text.split(/(\d+\.?\d*)/g).map((part, index) => {
    if (/\d/.test(part)) {
      return (
        <span
          key={index}
          className="bg-gradient-to-r from-purple-500 via-purple-400 to-white bg-clip-text text-transparent font-semibold"
        >
          {part}
        </span>
      );
    }
    return (
      <span key={index} className="text-gray-400">
        {part}
      </span>
    );
  });
};
const miningConfig = {
    1: { value: "0.00001732", progress: 15 },
    2: { value: "0.00003464", progress: 30 },
    3: { value: "0.00008640", progress: 45 },
    4: { value: "0.00043200", progress: 60 },
    5: { value: "0.01036800", progress: 80 },
    6: { value: "0.49766400", progress: 100 },
  };

  const currentMining = miningConfig[spin] || miningConfig[1];



  return (
    <div className="space-y-8 min-h-screen p-6 bg-rich-black">
      {role === "USER" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {revenueOverview.map((item) => (
            <StatCard
              key={item.title}
              title={item.title}
              value={item.value}
              iconImage={item.icon}
              change={item.change}
              changeType={item.changeType}
              path={item.path}
              data={item.data}
            />
          ))}
        </div>
      )}
      {role === "USER" && (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
    {softwareCards.map((item, index) => (
      <div
        key={index}
        className={`
          group relative overflow-hidden rounded-2xl p-7
          bg-gradient-to-br from-black via-[#0c1027] to-black
          border border-purple-500/20
          shadow-[0_15px_40px_rgba(0,0,0,0.8)]
          transition-all duration-500 ease-out
          hover:-translate-y-2 hover:border-purple-500/50
          hover:shadow-[0_0_60px_rgba(168,85,247,0.45)]
          ${item.locked ? "opacity-85 brightness-95" : ""}
        `}
      >
  
        <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
          <div className="absolute -top-32 -right-32 w-72 h-72 bg-purple-600/25 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-blue-600/20 rounded-full blur-[120px]" />
        </div>


        {item.locked && (
          <div className="absolute top-4 right-4 px-3 py-1 text-xs rounded-full bg-purple-500/10 border border-purple-400/30 text-purple-300">
            🔒
          </div>
        )}


        <h3 className="relative z-10 text-2xl font-extrabold text-white mb-2 tracking-wide">
          {item.title}
        </h3>

     
        <p className="relative z-10 text-sm font-semibold text-[#c3a86e] mb-3">
          {item.desc}
        </p>

   
        <div className="relative z-10 mb-10 text-base">
          {renderCalc(item.calc)}
        </div>

 
      <button
  disabled={item.locked}
  onClick={() => {
    setSpin(index + 1);

    // smooth scroll to BTC mining section
    setTimeout(() => {
      btcMiningRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 10);
  }}
  className={`
    relative z-10 w-full py-3 rounded-full
    text-lg font-bold tracking-wide
    transition-all duration-500 ease-out
    ${
      item.locked
        ? `
          bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-900
          text-purple-300 cursor-not-allowed
          opacity-80
        `
        : `
          bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600
          text-white
          hover:scale-[1.03]
          hover:shadow-[0_0_35px_rgba(139,92,246,0.65)]
          active:scale-95
        `
    }
  `}
>
  {item.phase}
</button>



      </div>
    ))}
  </div>
)}

      {role === "USER" && (
        <div
          className="w-full relative h-64 rounded-2xl overflow-hidden flex items-center justify-between px-8 hero-glass animate-pulse-glow"
          style={{
            backgroundImage: `url(${aiTradeBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="w-full h-full bg-space-cadet/70 absolute top-0 z-10 left-0"></div>
          <div className="relative z-50 text-left w-full lg:w-2/3">
            <h3 className="text-3xl font-bold hero-text-gradient mb-3 hero-glow-text">
              AI Trading Platform
            </h3>
            <p className="text-hero-secondary text-lg mb-6 max-w-2xl">
              Advanced AI algorithms for automated trading and maximum returns.
            </p>
            <button
              className="btn-primary flex items-center gap-3 text-lg hover-gold-shadow"
              onClick={() => navigate(AuthenticatedUserRouters.AI_TRADE)}
            >
              <Bot className="w-6 h-6" />
              Launch AI Trade Bot
              <TrendingUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
      
      {role === "USER" && (
        <div className="card hero-glass">
          <UserActivityProgress 
            totalInvestment={Number(totalIncome?.totalInvestment ?? totalIncome?.totalTransaction ?? 0)}
          />
        </div>
      )}

      {role === "ADMIN" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardData.map((item) => (
            <StatCard
              key={item.title}
              title={item.title}
              value={item.value}
              iconImage={item.icon}
              change={item.change}
              changeType={item.changeType}
              path={item.path}
              data={item.data}
            />
          ))}
        </div>
      )}

      {role === "USER" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 card hero-glass">
            <EarningsChart />
          </div>
          <div className="lg:col-span-1 card hero-glass">
            <ProfileCard />
          </div>
        </div>
      )}
      <div className="card hero-glass">
        <Transactions history={transactionHistory} />
      </div>

      {/* BTC MINING  SECTION */}
<div ref={btcMiningRef}>
  <BTCMiningSection
    value={currentMining.value}
    progress={currentMining.progress}
  />
</div>



    </div>
    
    
  );
  
};

export default Dashboard1;