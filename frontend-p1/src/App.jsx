import './App.css';
import { useState } from 'react';
import axios from 'axios';

function App() {

    const [pdfview, setpdfview] = useState(false);

    const [search, setsearch] = useState("");
    const [submittedsearch, setsubmittedsearch] = useState("");

    const [ct, setct] = useState(true);
    const [submittedct, setsubmittedct] = useState(true);

    const [midsem, setmidsem] = useState(true);
    const [submittedmidsem, setsubmittedmidsem] = useState(true);

    const [endsem, setendsem] = useState(true);
    const [submittedendsem, setsubmittedendsem] = useState(true);

    const [year, setyear] = useState("All Year");
    const [relevenceyear, setrelevenceyear] = useState("relevance");
    const [asds, setasds] = useState("descending");

    const [results, setresults] = useState([]);
    const [loading, setloading] = useState(false);

    // Search input
    function handleSearch(event) {
        setsearch(event.target.value);
    }

    // Checkbox handlers
    function handlecheckboxesct(event) {
        setct(event.target.checked);
    }

    function handlecheckboxesmidsem(event) {
        setmidsem(event.target.checked);
    }

    function handlecheckboxesendsem(event) {
        setendsem(event.target.checked);
    }

    // Sorting handlers
    function handleyear(event) {
        setyear(event.target.value);
    }

    function handleasds(event) {
        setasds(event.target.value);
    }

    function handlerelevenceyear(event) {
        setrelevenceyear(event.target.value);
    }

    // Search backend
    async function handleSubmit() {

        if (search.trim() === "") {
            alert("Please enter a course name or code");
            return;
        }

        try {

            setloading(true);

            const response = await axios.get(
                "http://localhost:8000/search/searchpapers",
                {
                    params: {
                        papersearch: search.trim()
                    }
                }
            );

            if (response.data.success === false) {
                setresults([]);
            } else {
                setresults(response.data.data || []);
            }

            setsubmittedsearch(search);

            setsubmittedct(ct);
            setsubmittedmidsem(midsem);
            setsubmittedendsem(endsem);

            setpdfview(true);

        } catch (error) {

            console.error("Search error:", error);

            alert("Unable to fetch papers. Please check your backend.");

            setresults([]);

        } finally {

            setloading(false);

        }
    }

    // Share search
    async function handleshare() {

        try {

            if (navigator.share) {

                await navigator.share({
                    title: "IIT Kharagpur PYQ Repository",
                    text: `Check out question papers for ${submittedsearch}`,
                    url: window.location.href
                });

            } else {

                await navigator.clipboard.writeText(window.location.href);

                alert("Search page link copied!");

            }

        } catch (error) {

            console.log("Sharing cancelled or failed:", error);

        }
    }

    // Exam type filtering
    const selectedExams = [];

    if (submittedct) selectedExams.push("ct");
    if (submittedmidsem) selectedExams.push("mid");
    if (submittedendsem) selectedExams.push("end");

    const resultpdf = results.filter(function(item) {

        return selectedExams.some(function(exam) {

            const actualExam = (item.examtype || "").toLowerCase();

            return actualExam.includes(exam);

        });

    });

    // Year filtering
    const yearfilteredpdf = year !== "All Year"
        ? resultpdf.filter(function(item) {
            return Number(item.examyear) === Number(year);
        })
        : resultpdf;

    // Sorting
    const sortedfinalpdf = [...yearfilteredpdf];

    if (relevenceyear === "year") {

        sortedfinalpdf.sort(function(a, b) {

            return Number(a.examyear) - Number(b.examyear);

        });

    } else if (relevenceyear === "coursename") {

        sortedfinalpdf.sort(function(a, b) {

            return (a.course_name || "").localeCompare(
                b.course_name || ""
            );

        });

    }

    // Ascending / Descending
    if (asds === "descending") {

        sortedfinalpdf.reverse();

    }

    return (

        <div className="mainpage">

            {/* Navigation */}
            <nav className="navbar">

                <div className="brand">

                    <div className="brand-logo">IIT</div>

                    <div>
                        <h2>IIT Kharagpur</h2>
                        <p>PYQ Repository</p>
                    </div>

                </div>

                <div className="nav-links">
                    <span>Home</span>
                    <span>Browse</span>
                    <span>About</span>
                </div>

            </nav>


            {/* Hero Section */}
            <header className="hero">

                <h1>
                    Explore IIT KGP
                    <span>Previous Year Papers</span>
                </h1>

                <h2>Search • Learn • Prepare Better</h2>

                <p>
                    Access question papers from previous years
                    and prepare smarter for your exams.
                </p>

            </header>


            {/* Search Section */}
            <section className="input-section">

                <h2>Find Your Question Papers</h2>

                <div className="search-bar">

                    <input
                        id="course-input"
                        type="text"
                        placeholder="Enter course name or code"
                        value={search}
                        onChange={handleSearch}
                        onKeyDown={function(event) {
                            if (event.key === "Enter") {
                                handleSubmit();
                            }
                        }}
                    />

                </div>


                <div className="checkboxes">

                    <h3>Exam Type:</h3>

                    <div className="classtest">

                        <input
                            type="checkbox"
                            id="exam1"
                            checked={ct}
                            onChange={handlecheckboxesct}
                        />

                        <label htmlFor="exam1">Class Test</label>

                    </div>


                    <div className="midsem">

                        <input
                            type="checkbox"
                            id="exam2"
                            checked={midsem}
                            onChange={handlecheckboxesmidsem}
                        />

                        <label htmlFor="exam2">Mid Sem</label>

                    </div>


                    <div className="endsem">

                        <input
                            type="checkbox"
                            id="exam3"
                            checked={endsem}
                            onChange={handlecheckboxesendsem}
                        />

                        <label htmlFor="exam3">End Sem</label>

                    </div>

                </div>


                <div className="search-btns">

                    <button
                        className="btn-1"
                        onClick={handleSubmit}
                        disabled={loading}
                    >

                        {loading ? "Searching..." : "Search Papers →"}

                    </button>


                    <button
                        className="btn-2"
                        onClick={handleshare}
                    >
                        Share Search
                    </button>

                </div>

            </section>


            {/* Statistics Section */}
            <section className="stats">

                <div className="stat-card">

                    <h2>📄</h2>

                    <div>
                        <h3>Question Papers</h3>
                        <p>Previous year papers</p>
                    </div>

                </div>


                <div className="stat-card">

                    <h2>📚</h2>

                    <div>
                        <h3>Multiple Subjects</h3>
                        <p>Explore your courses</p>
                    </div>

                </div>


                <div className="stat-card">

                    <h2>🎓</h2>

                    <div>
                        <h3>IIT Kharagpur</h3>
                        <p>Academic resources</p>
                    </div>

                </div>

            </section>


            {/* Results Section */}
            <section className="output-section">

                {pdfview && (

                    <div className="output-section-1">

                        <div className="results-heading">

                            <h2>Recent Question Papers</h2>

                            <p>
                                Results for: {submittedsearch}
                            </p>

                        </div>


                        {/* Sorting */}
                        <div className="sort-btns">

                            <div className="year-sort">

                                <select onChange={handleyear} value={year}>

                                    <option value="All Year">All Years</option>
                                    <option value="2026">2026</option>
                                    <option value="2025">2025</option>
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>

                                </select>

                            </div>


                            <div className="relevence-sort">

                                <select
                                    onChange={handlerelevenceyear}
                                    value={relevenceyear}
                                >

                                    <option value="relevance">Sort By Relevance</option>
                                    <option value="year">Sort By Year</option>
                                    <option value="coursename">Sort By Course Name</option>

                                </select>

                            </div>


                            <div className="asce-dece-sort">

                                <select onChange={handleasds} value={asds}>

                                    <option value="descending">Descending</option>
                                    <option value="ascending">Ascending</option>

                                </select>

                            </div>

                        </div>


                        {/* PDF Results */}
                        <div className="pdfs-box">

                            {sortedfinalpdf.length > 0 ? (

                                sortedfinalpdf.map(function(item, index) {

                                    return (

                                        <div key={item._id || index} className="result-boxes">

                                            <div className="pdf-name">

                                                <h3>{item.course_name}</h3>

                                                <div className="pdf-details">

                                                    <span>{item.course_code}</span>

                                                    <span>{item.examyear}</span>

                                                    <span>{item.examtype}</span>

                                                </div>

                                            </div>


                                            <div className="open-btn">

                                                <button
                                                    className="open"
                                                    onClick={function() {

                                                        window.open(
                                                            `http://localhost:8000/pdf/${item.pdfurl}`,
                                                            "_blank"
                                                        );

                                                    }}
                                                >
                                                    📁
                                                </button>


                                                <button
                                                    className="share"
                                                    onClick={handleshare}
                                                >
                                                    🛫
                                                </button>

                                            </div>

                                        </div>

                                    );

                                })

                            ) : (

                                <p>No question papers found.</p>

                            )}

                        </div>

                    </div>

                )}

            </section>

        </div>

    );

}

export default App;