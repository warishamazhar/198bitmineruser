import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { Routes, Route, Navigate } from "react-router-dom";

// USER LAYOUT
import DashboardLayout2 from "../../screens/UserPanel/DashboardLayout2";
import Dashboard1 from "../../screens/UserPanel/Dashboard1";

// USER PAGES
import ProfilePage from "../../screens/UserPanel/ProfilePage";
import Teams from "../../screens/UserPanel/Teams";
import RequestWithdrawal from "../../screens/UserPanel/RequestWithdrawal";
import InvestmentPage from "../../screens/UserPanel/InvestmentPage";
import ReinvestmentPage from "../../screens/UserPanel/ReinvestmentPage";
import MyEarningsPage from "../../screens/UserPanel/MyEarningsPage";
import InvestmentHistoryPage from "../../screens/UserPanel/InvestmentHistoryPage";
import TradingIncomeHistory from "../../screens/UserPanel/TradingIncomeHistory";
import UserFundTransfer from "../../screens/UserPanel/UserFundTransfer";
import WalletDepositPage from "../../screens/UserPanel/WalletDepositPage";
import DepositWalletHistory from "../../screens/UserPanel/DepositWalletHistory";
import AiTrade from "./UserPanel/AiTrade";
import InvestmentReport from "../../screens/UserPanel/InvestmentReport";

// ADMIN
import AllUsers from "../../screens/AdminPanel/AllUsers";
const MyDirect = () => <div>My Direct</div>;
const WithdrawalHistory = () => <div>Withdrawal History</div>;
const FundTransferHistory = () => <div>Fund Transfer History</div>;
const ReferralIncomeHistory = () => <div>Referral Income History</div>;
const LevelIncomeHistory = () => <div>Level Income History</div>;
const RaiseTicket = () => <div>Raise Ticket</div>;
const TicketHistory = () => <div>Ticket History</div>;
const DollarBank = () => <div>Dollar Bank</div>;
const DollarBankInvestments = () => <div>Dollar Bank Investments</div>;

const Authenticated = () => {
  const role = useSelector((state) => state?.isLoggedUser?.role);

  // FORCE LIGHT THEME
  // useEffect(() => {
  //   const root = document.documentElement;
  //   root.classList.remove("dark");
  //   root.classList.add("light");
  //   return () => root.classList.remove("light");
  // }, []);
  useEffect(() => {
  document.documentElement.classList.remove("dark");
  document.documentElement.classList.add("light");
}, []);


 if (!role) {
  return <div style={{ padding: 20 }}>Checking session…</div>;
}


  return (
    <Routes>
      {/* ================= USER PANEL ================= */}
      {role === "USER" && (
        <Route element={<DashboardLayout2 />}>
          <Route index element={<Dashboard1 />} />

          <Route path="profile" element={<ProfilePage />} />
          <Route path="my-team" element={<Teams />} />
          <Route path="withdraw" element={<RequestWithdrawal />} />

          <Route path="invest" element={<InvestmentPage />} />
          <Route path="reinvest" element={<ReinvestmentPage />} />
          <Route path="my-earning" element={<MyEarningsPage />} />
          <Route path="investment-history" element={<InvestmentHistoryPage />} />
          <Route
            path="trading-income-history"
            element={<TradingIncomeHistory />}
          />

          <Route path="fund-transfer" element={<UserFundTransfer />} />
          <Route path="wallet-deposit" element={<WalletDepositPage />} />
          <Route path="wallet-history" element={<DepositWalletHistory />} />

          <Route path="ai-trade" element={<AiTrade />} />
          <Route path="investment-report" element={<InvestmentReport />} />
          <Route path="my-direct" element={<MyDirect />} />
<Route path="withdrawal-history" element={<WithdrawalHistory />} />
<Route path="fund-transfer-history" element={<FundTransferHistory />} />
<Route path="referral-income-history" element={<ReferralIncomeHistory />} />
<Route path="level-income-history" element={<LevelIncomeHistory />} />
<Route path="raise-ticket" element={<RaiseTicket />} />
<Route path="ticket-history" element={<TicketHistory />} />
<Route path="dollar-bank" element={<DollarBank />} />
<Route path="dollar-bank-investments" element={<DollarBankInvestments />} />

        </Route>
      )}

      {/* ================= ADMIN PANEL ================= */}
      {role === "ADMIN" && (
        <Route element={<DashboardLayout2 />}>
          <Route index element={<Dashboard1 />} />
          <Route path="users" element={<AllUsers />} />
        </Route>
      )}

      {/* ================= FALLBACK ================= */}
      {/* <Route path="*" element={<Navigate to="/user" replace />} /> */}
    </Routes>
  );
};

export default Authenticated; 
// import { Routes, Route } from "react-router-dom";
// import { useSelector } from "react-redux";

// import DashboardLayout2 from "../../screens/UserPanel/DashboardLayout2";
// import Dashboard1 from "../../screens/UserPanel/Dashboard1";

// import ProfilePage from "../../screens/UserPanel/ProfilePage";
// import Teams from "../../screens/UserPanel/Teams";
// import InvestmentPage from "../../screens/UserPanel/InvestmentPage";
// import ReinvestmentPage from "../../screens/UserPanel/ReinvestmentPage";
// import MyEarningsPage from "../../screens/UserPanel/MyEarningsPage";
// import TradingIncomeHistory from "../../screens/UserPanel/TradingIncomeHistory";
// import InvestmentReport from "../../screens/UserPanel/InvestmentReport";
// import AiTrade from "../../components/Screen/UserPanel/AiTrade";

// const Authenticated = () => {
//   const role = useSelector((state) => state?.isLoggedUser?.role) || "USER";

//   return (
//     <Routes>
//       <Route element={<DashboardLayout2 />}>
//         <Route index element={<Dashboard1 />} />

//         <Route path="profile" element={<ProfilePage />} />
//         <Route path="my-team" element={<Teams />} />

//         <Route path="invest" element={<InvestmentPage />} />
//         <Route path="reinvest" element={<ReinvestmentPage />} />

//         <Route path="my-earning" element={<MyEarningsPage />} />
//         <Route path="trading-income-history" element={<TradingIncomeHistory />} />

//         <Route path="investment-report" element={<InvestmentReport />} />
//         <Route path="ai-trade" element={<AiTrade />} />
//       </Route>
//     </Routes>
//   );
// };

// export default Authenticated;
