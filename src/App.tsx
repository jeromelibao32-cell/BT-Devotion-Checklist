import React, { useState, useMemo } from 'react';

type Member = {
  name: string;
  days: boolean[];
  tracked: boolean;
};

type Group = {
  name: string;
  members: Member[];
};

const initialGroups: Group[] = [
  {
    name: "BOYS GROUP 1",
    members: [
      { name: "Jerome", days: [true, true, true, false, true, false], tracked: true },
      { name: "Khen", days: [false, true, true, true, false, false], tracked: true },
      { name: "Christian*", days: [false, false, false, false, false, false], tracked: false }
    ]
  },
  {
    name: "BOYS GROUP 2",
    members: [
      { name: "Carl", days: [true, true, true, true, false, false], tracked: true },
      { name: "Jeyrold", days: [true, false, true, false, false, false], tracked: true },
      { name: "Xavier*", days: [false, false, false, false, false, false], tracked: false }
    ]
  },
  {
    name: "BOYS GROUP 3",
    members: [
      { name: "Daniel", days: [true, true, true, true, true, false], tracked: true },
      { name: "Angelo", days: [true, true, true, true, true, false], tracked: true },
      { name: "Zigfrey*", days: [false, false, false, false, false, false], tracked: false }
    ]
  },
  {
    name: "BOYS GROUP 4",
    members: [
      { name: "Cjay", days: [true, false, true, false, true, false], tracked: true },
      { name: "Jomari", days: [false, false, false, true, false, false], tracked: true },
      { name: "Joshua*", days: [false, false, false, false, false, false], tracked: false }
    ]
  },
  {
    name: "GIRLS GROUP 1",
    members: [
      { name: "Jhamen", days: [true, true, true, true, false, false], tracked: true },
      { name: "Amor", days: [true, false, true, true, false, false], tracked: true },
      { name: "Rhea", days: [false, true, true, false, false, false], tracked: true },
      { name: "Claudine*", days: [false, false, false, false, false, false], tracked: false }
    ]
  },
  {
    name: "GIRLS GROUP 2",
    members: [
      { name: "Ricca", days: [true, true, true, false, true, false], tracked: true },
      { name: "Hazel", days: [false, true, true, true, false, false], tracked: true },
      { name: "Erika", days: [true, true, true, true, false, false], tracked: true }
    ]
  },
  {
    name: "GIRLS GROUP 3",
    members: [
      { name: "Regine", days: [false, true, true, true, false, false], tracked: true },
      { name: "Jessa", days: [true, true, true, true, true, false], tracked: true },
      { name: "Jensie", days: [true, true, true, true, false, false], tracked: true }
    ]
  }
];

export default function App() {
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [selectedDate, setSelectedDate] = useState<string>("2026-02-23");

  const toggleDay = (gIndex: number, mIndex: number, dIndex: number) => {
    const newGroups = [...groups];
    newGroups[gIndex].members[mIndex].days[dIndex] = !newGroups[gIndex].members[mIndex].days[dIndex];
    setGroups(newGroups);
  };

  const { weekDates, monthDisplay } = useMemo(() => {
    const [year, month, day] = selectedDate.split('-');
    const baseDate = new Date(Number(year), Number(month) - 1, Number(day));
    
    // Adjust to the closest Monday
    const dayOfWeek = baseDate.getDay();
    const diff = baseDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(baseDate.setDate(diff));
    
    const dates = [];
    for (let i = 0; i < 6; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      dates.push(d);
    }
    
    const startMonth = dates[0].toLocaleString('default', { month: 'long' });
    const endMonth = dates[5].toLocaleString('default', { month: 'long' });
    const startYear = dates[0].getFullYear();
    const endYear = dates[5].getFullYear();
    
    let monthText = `${startMonth} ${startYear}`;
    if (startMonth !== endMonth) {
      monthText = startYear !== endYear ? 
        `${startMonth} ${startYear} - ${endMonth} ${endYear}` : 
        `${startMonth} - ${endMonth} ${startYear}`;
    }

    return { weekDates: dates, monthDisplay: monthText };
  }, [selectedDate]);

  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 font-sans">
      <header className="bg-slate-800 text-white p-5 rounded-lg mb-5 text-center shadow-md">
        <h1 className="text-xl md:text-2xl font-bold mb-4 uppercase tracking-wide">
          Breakthrough Leaders & Batch Maningas<br />Devotion Tally
        </h1>
        <div className="bg-white/10 p-4 rounded-lg inline-block">
          <label htmlFor="week-picker" className="font-bold mr-2">Select Week Date: </label>
          <input 
            type="date" 
            id="week-picker" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="p-2 border-none rounded text-slate-800 text-base mb-2"
          />
          <h2 className="text-xl text-teal-400 mt-1 font-semibold">{monthDisplay}</h2>
        </div>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {groups.map((group, gIndex) => {
          let teamTotal = 0;
          
          return (
            <div key={group.name} className="bg-white rounded-lg p-4 shadow-sm flex flex-col">
              <h3 className="text-slate-800 border-b-2 border-teal-500 pb-2 mb-4 text-lg font-bold">
                {group.name}
              </h3>
              
              <div className="overflow-x-auto flex-grow">
                <table className="w-full border-collapse min-w-[300px]">
                  <thead>
                    <tr>
                      <th className="text-left font-bold text-slate-800 bg-slate-50 p-2 border-b border-slate-200 text-sm">Name</th>
                      {weekDates.map((date, i) => (
                        <th key={i} className="text-center font-semibold bg-slate-50 p-2 border-b border-slate-200 text-sm">
                          {dayNames[i]}<br />
                          <small className="text-slate-500 text-xs">{date.getDate()}</small>
                        </th>
                      ))}
                      <th className="text-center font-semibold bg-slate-50 p-2 border-b border-slate-200 text-sm">Missed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.members.map((member, mIndex) => {
                      let missed = 0;
                      member.days.forEach(day => {
                        if (!day) missed++;
                      });
                      
                      let displayMissed: string | number = missed;
                      if (member.tracked) {
                        teamTotal += missed;
                      } else {
                        displayMissed = '-';
                      }

                      return (
                        <tr key={member.name}>
                          <td className="text-left font-bold text-slate-800 p-2 border-b border-slate-200 text-sm md:text-base">
                            {member.name}
                          </td>
                          {member.days.map((day, dIndex) => (
                            <td key={dIndex} className="text-center p-2 border-b border-slate-200">
                              <input 
                                type="checkbox" 
                                checked={day}
                                onChange={() => toggleDay(gIndex, mIndex, dIndex)}
                                className="w-4 h-4 md:w-5 md:h-5 cursor-pointer accent-teal-500"
                              />
                            </td>
                          ))}
                          <td className="text-center font-bold text-red-500 p-2 border-b border-slate-200 text-sm md:text-base">
                            {displayMissed}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-4 text-right font-bold text-lg text-slate-800 bg-slate-50 p-3 rounded">
                TEAM TOTAL: {teamTotal}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
