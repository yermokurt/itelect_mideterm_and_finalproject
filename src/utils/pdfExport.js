import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

// Log to help debugging
const log = (msg) => console.log(`[PDF Export] ${msg}`);

export const exportToPDF = (analytics, trending, topPosts) => {
  log("Starting Full Analytics Export...");
  try {
    const doc = new jsPDF();
    const timestamp = new Date().toLocaleString();

    // Title
    doc.setFontSize(22);
    doc.text("PostPal Analytics Report", 14, 20);
    
    doc.setFontSize(10);
    doc.text(`Generated on: ${timestamp}`, 14, 30);

    // Summary Section
    doc.setFontSize(16);
    doc.text("Summary Metrics", 14, 45);
    
    const summaryData = [
      ["Metric", "Value"],
      ["Total Users", analytics.userCount],
      ["Total Posts", analytics.postCount],
      ["Total Likes", analytics.totalLikes],
      ["Total Reports", analytics.reportCount]
    ];

    autoTable(doc, {
      startY: 50,
      head: [summaryData[0]],
      body: summaryData.slice(1),
      theme: 'grid',
      headStyles: { fillColor: [16, 80, 48] }
    });

    const trendingY = (doc).lastAutoTable?.finalY ? (doc).lastAutoTable.finalY + 15 : 100;
    doc.setFontSize(16);
    doc.text("Trending Topics", 14, trendingY);
    
    const trendingData = trending.map(t => [t.category, t.posts, t.likes, t.trendScore]);
    
    autoTable(doc, {
      startY: trendingY + 5,
      head: [["Category", "Posts", "Likes", "Trend Score"]],
      body: trendingData,
      theme: 'grid',
      headStyles: { fillColor: [16, 80, 48] }
    });

    // Top Posts
    doc.addPage();
    doc.setFontSize(16);
    doc.text("Top 10 Posts", 14, 20);

    const topPostsData = topPosts.map(p => [
      p.author + (p.isAdmin ? " (Admin)" : ""),
      p.topic,
      p.likes,
      new Date(p.createdAt).toLocaleDateString()
    ]);

    autoTable(doc, {
      startY: 25,
      head: [["Author", "Category", "Likes", "Date"]],
      body: topPostsData,
      theme: 'grid',
      headStyles: { fillColor: [16, 80, 48] }
    });

    doc.save(`PostPal_Full_Analytics_${new Date().toISOString().split('T')[0]}.pdf`);
    log("Full Analytics Export Complete.");
  } catch (err) {
    console.error("PDF Export Error:", err);
    alert("Error generating PDF. Check console for details.");
  }
};

export const exportTrendingPDF = (trending) => {
  log("Starting Trending Export...");
  try {
    const doc = new jsPDF();
    const timestamp = new Date().toLocaleString();

    doc.setFontSize(22);
    doc.text("PostPal Trending Topics Report", 14, 20);
    
    doc.setFontSize(10);
    doc.text(`Generated on: ${timestamp}`, 14, 30);

    const trendingData = trending.map((t, idx) => [idx + 1, t.category, t.posts, t.likes, t.trendScore]);
    
    autoTable(doc, {
      startY: 40,
      head: [["Rank", "Category", "Posts", "Likes", "Trend Score"]],
      body: trendingData,
      theme: 'grid',
      headStyles: { fillColor: [16, 80, 48] }
    });

    doc.save(`PostPal_Trending_Report_${new Date().toISOString().split('T')[0]}.pdf`);
    log("Trending Export Complete.");
  } catch (err) {
    console.error("PDF Export Error:", err);
    alert("Error generating PDF. Check console for details.");
  }
};

export const exportTopPostsPDF = (topPosts) => {
  log("Starting Top Posts Export...");
  try {
    const doc = new jsPDF();
    const timestamp = new Date().toLocaleString();

    doc.setFontSize(22);
    doc.text("PostPal Top 10 Bulletins Report", 14, 20);
    
    doc.setFontSize(10);
    doc.text(`Generated on: ${timestamp}`, 14, 30);

    const topPostsData = topPosts.map((p, idx) => [
      idx + 1,
      p.author + (p.isAdmin ? " (Admin)" : ""),
      p.topic,
      p.likes,
      new Date(p.createdAt).toLocaleDateString()
    ]);

    autoTable(doc, {
      startY: 40,
      head: [["Rank", "Author", "Category", "Likes", "Date"]],
      body: topPostsData,
      theme: 'grid',
      headStyles: { fillColor: [16, 80, 48] }
    });

    doc.save(`PostPal_TopPosts_Report_${new Date().toISOString().split('T')[0]}.pdf`);
    log("Top Posts Export Complete.");
  } catch (err) {
    console.error("PDF Export Error:", err);
    alert("Error generating PDF. Check console for details.");
  }
};
