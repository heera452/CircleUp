
import { useMemo, useState } from "react";
import {
  Wallet,
  Plus,
  X,
  Trash2,
  Users,
  Receipt,
  IndianRupee,
  ArrowDownLeft,
  ArrowUpRight,
  Calculator,
} from "lucide-react";

function Expenses() {
  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("circleup_expenses")) || [];
    } catch {
      return [];
    }
  });

  const [groups] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("circleup_groups")) || [];
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("You");
  const [participants, setParticipants] = useState("You, Friend 1, Friend 2");
  const [groupName, setGroupName] = useState("General");
  const [error, setError] = useState("");

  const saveExpenses = (updated) => {
    setExpenses(updated);
    localStorage.setItem("circleup_expenses", JSON.stringify(updated));
  };

  const people = useMemo(() => {
    const names = new Set();

    expenses.forEach((expense) => {
      names.add(expense.paidBy);
      expense.participants.forEach((person) => names.add(person));
    });

    return [...names];
  }, [expenses]);

  const balances = useMemo(() => {
    const result = {};

    expenses.forEach((expense) => {
      const share = expense.amount / expense.participants.length;

      expense.participants.forEach((person) => {
        result[person] = (result[person] || 0) - share;
      });

      result[expense.paidBy] =
        (result[expense.paidBy] || 0) + expense.amount;
    });

    return result;
  }, [expenses]);

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const totalExpenses = expenses.length;

  const addExpense = (event) => {
    event.preventDefault();
    setError("");

    const numericAmount = Number(amount);

    const memberList = [
      ...new Set(
        participants
          .split(",")
          .map((person) => person.trim())
          .filter(Boolean)
      ),
    ];

    if (!title.trim()) {
      setError("Please enter an expense title.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a valid amount greater than zero.");
      return;
    }

    if (memberList.length === 0) {
      setError("Please enter at least one participant.");
      return;
    }

    if (!memberList.includes(paidBy)) {
      setError("The person who paid must be included in the participants.");
      return;
    }

    const newExpense = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title: title.trim(),
      amount: Math.round(numericAmount * 100) / 100,
      paidBy,
      participants: memberList,
      groupName,
      date: new Date().toLocaleDateString(),
    };

    saveExpenses([newExpense, ...expenses]);

    setTitle("");
    setAmount("");
    setShowForm(false);
  };

  const deleteExpense = (id) => {
    if (!window.confirm("Delete this expense?")) return;

    saveExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const formatMoney = (value) =>
    `₹${Math.abs(value).toFixed(2)}`;

  return (
    <div className="expenses-page">
      <div className="expenses-header">
        <div>
          <span className="expenses-eyebrow">CIRCLEUP FINANCE</span>
          <h1>Expenses</h1>
          <p>Split bills, track spending and settle up with friends.</p>
        </div>

        <button
          className="expense-add-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Expense
        </button>
      </div>

      <div className="expense-summary-grid">
        <div className="expense-summary-card">
          <div className="expense-summary-icon purple">
            <Wallet size={22} />
          </div>
          <div>
            <span>Total Expenses</span>
            <h2>{formatMoney(totalSpent)}</h2>
          </div>
        </div>

        <div className="expense-summary-card">
          <div className="expense-summary-icon orange">
            <Receipt size={22} />
          </div>
          <div>
            <span>Number of Bills</span>
            <h2>{totalExpenses}</h2>
          </div>
        </div>

        <div className="expense-summary-card">
          <div className="expense-summary-icon green">
            <Users size={22} />
          </div>
          <div>
            <span>People Involved</span>
            <h2>{people.length}</h2>
          </div>
        </div>
      </div>

      <div className="expense-content-grid">
        <section className="expense-history-section">
          <div className="expense-section-heading">
            <div>
              <h2>Recent Expenses</h2>
              <p>Your group's shared spending history.</p>
            </div>
          </div>

          {expenses.length === 0 ? (
            <div className="expense-empty">
              <div className="expense-empty-icon">
                <Receipt size={35} />
              </div>
              <h3>No expenses yet</h3>
              <p>Add your first expense to start splitting bills.</p>
              <button
                className="expense-add-btn"
                onClick={() => setShowForm(true)}
              >
                <Plus size={17} />
                Add First Expense
              </button>
            </div>
          ) : (
            <div className="expense-list">
              {expenses.map((expense) => {
                const share =
                  expense.amount / expense.participants.length;

                return (
                  <article className="expense-item" key={expense.id}>
                    <div className="expense-item-icon">
                      <IndianRupee size={20} />
                    </div>

                    <div className="expense-item-info">
                      <h3>{expense.title}</h3>
                      <p>
                        Paid by <strong>{expense.paidBy}</strong>
                        {" · "}
                        {expense.groupName}
                      </p>
                      <span>
                        {expense.date} · {expense.participants.length} people
                      </span>
                    </div>

                    <div className="expense-item-amount">
                      <strong>{formatMoney(expense.amount)}</strong>
                      <span>
                        {formatMoney(share)} / person
                      </span>
                    </div>

                    <button
                      className="expense-delete-btn"
                      onClick={() => deleteExpense(expense.id)}
                      aria-label="Delete expense"
                    >
                      <Trash2 size={17} />
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <aside className="expense-balance-section">
          <div className="expense-section-heading">
            <div>
              <h2>Balances</h2>
              <p>Overall balance from recorded expenses.</p>
            </div>
          </div>

          {people.length === 0 ? (
            <div className="expense-balance-empty">
              <Calculator size={30} />
              <p>Your balances will appear here.</p>
            </div>
          ) : (
            <div className="expense-balance-list">
              {people.map((person) => {
                const balance = balances[person] || 0;

                return (
                  <div className="expense-balance-item" key={person}>
                    <div className="expense-avatar">
                      {person.charAt(0).toUpperCase()}
                    </div>

                    <div className="expense-balance-person">
                      <strong>{person}</strong>
                      <span>
                        {balance > 0.005
                          ? "Should receive"
                          : balance < -0.005
                            ? "Owes"
                            : "Settled"}
                      </span>
                    </div>

                    <div
                      className={
                        balance > 0.005
                          ? "balance-positive"
                          : balance < -0.005
                            ? "balance-negative"
                            : "balance-neutral"
                      }
                    >
                      {balance > 0.005 ? (
                        <ArrowDownLeft size={15} />
                      ) : balance < -0.005 ? (
                        <ArrowUpRight size={15} />
                      ) : null}

                      {formatMoney(balance)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="expense-balance-note">
            <Calculator size={17} />
            <p>
              Positive means the person should receive money.
              Negative means the person owes money.
            </p>
          </div>
        </aside>
      </div>

      {showForm && (
        <div
          className="expense-modal-overlay"
          onClick={() => setShowForm(false)}
        >
          <div
            className="expense-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="expense-modal-header">
              <div>
                <h2>Add New Expense</h2>
                <p>Enter the bill details below.</p>
              </div>

              <button
                className="expense-close-btn"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addExpense}>
              <label>Expense Title</label>
              <input
                type="text"
                placeholder="Example: Dinner, Movie tickets..."
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={100}
                required
              />

              <label>Total Amount (₹)</label>
              <input
                type="number"
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                required
              />

              <label>Group</label>
              <select
                value={groupName}
                onChange={(event) => setGroupName(event.target.value)}
              >
                <option value="General">General</option>
                {groups.map((group) => (
                  <option key={group.id} value={group.name}>
                    {group.name}
                  </option>
                ))}
              </select>

              <label>Paid By</label>
              <input
                type="text"
                value={paidBy}
                onChange={(event) => setPaidBy(event.target.value)}
                placeholder="Who paid?"
                required
              />

              <label>Participants</label>
              <input
                type="text"
                value={participants}
                onChange={(event) => setParticipants(event.target.value)}
                placeholder="You, Friend 1, Friend 2"
                required
              />

              <p className="expense-input-hint">
                Separate participant names with commas. The amount will be
                divided equally among them.
              </p>

              {error && <div className="expense-form-error">{error}</div>}

              <div className="expense-form-actions">
                <button
                  type="button"
                  className="expense-cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="expense-submit-btn">
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Expenses;
