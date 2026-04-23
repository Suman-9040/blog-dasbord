const posts = [
  { id: 1, title: "How JWT Auth Works", status: "Published" },
  { id: 2, title: "MongoDB Indexing Basics", status: "Draft" },
  { id: 3, title: "Express Error Handling", status: "Published" },
  { id: 4, title: "Role-Based Access Control", status: "Draft" },
];

const postCount = document.getElementById("postCount");
const publishedCount = document.getElementById("publishedCount");
const draftCount = document.getElementById("draftCount");
const postList = document.getElementById("postList");
const publishedBar = document.getElementById("publishedBar");
const draftBar = document.getElementById("draftBar");

function renderDashboard() {
  const published = posts.filter((post) => post.status === "Published").length;
  const drafts = posts.filter((post) => post.status === "Draft").length;

  postCount.textContent = String(posts.length);
  publishedCount.textContent = String(published);
  draftCount.textContent = String(drafts);
  publishedBar.style.width = `${(published / posts.length) * 100}%`;
  draftBar.style.width = `${(drafts / posts.length) * 100}%`;

  posts.forEach((post) => {
    const item = document.createElement("article");
    item.className = "post";
    item.innerHTML = `
      <h3>${post.title}</h3>
      <span class="tag">${post.status}</span>
    `;
    postList.appendChild(item);
  });
}

renderDashboard();
