document.addEventListener('DOMContentLoaded', function(){

  if (document.querySelector('.hero')) {
    // This is the index page
    const start = document.getElementById('start-btn');
    start.addEventListener('click', ()=>{
      window.location.href = 'quiz.html';
    });
    const learn = document.getElementById('learn-btn');
    learn.addEventListener('click', ()=>{
      alert('This quiz will recommend jewelry based on your preferences.');
    });

  } else if (document.getElementById('quiz')) {
    // This is the quiz page
    const quizSection = document.getElementById('quiz');
    const quizContainer = quizSection.querySelector('.quiz-container');
    const progressBar = document.getElementById('progress-bar');
    const qCurrent = document.getElementById('q-current');
    const qTotal = document.getElementById('q-total');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const optionsEl = document.getElementById('options');
    const questionTitle = document.getElementById('question-title');

    const QUIZ = window.QUIZ_DATA || [];
    let index = 0;
    const answers = new Array(QUIZ.length).fill(null);

    function animatedRenderQuestion(i) {
      quizContainer.classList.add('fade-out');
      setTimeout(() => {
        renderQuestion(i);
        quizContainer.classList.remove('fade-out');
      }, 300);
    }

    function renderQuestion(i){
      const q = QUIZ[i];
      if(!q) return;
      qCurrent.textContent = i+1;
      qTotal.textContent = QUIZ.length;
      questionTitle.textContent = q.question;
      // render options
      optionsEl.innerHTML = '';
      q.options.forEach(opt=>{
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.dataset.optId = opt.id;
        btn.textContent = opt.text;
        // if previously selected, mark
        if(answers[i] && answers[i] === opt.id) btn.classList.add('selected');
        optionsEl.appendChild(btn);
      });
      // update progress
      const pct = Math.round(((i+1)/QUIZ.length)*100);
      progressBar.style.width = pct + '%';
      // enable/disable prev
      prevBtn.disabled = i === 0;
    }

    optionsEl.addEventListener('click', (e)=>{
      const btn = e.target.closest('.option');
      if(!btn) return;
      Array.from(optionsEl.querySelectorAll('.option')).forEach(o=>o.classList.remove('selected'));
      btn.classList.add('selected');
      answers[index] = btn.dataset.optId;
    });

    prevBtn.addEventListener('click', ()=>{
      if(index>0){ index--; animatedRenderQuestion(index); }
    });

    nextBtn.addEventListener('click', ()=>{
        if(!answers[index]){
          alert('Please select an option before continuing.');
          return;
        }

        if(index < QUIZ.length-1){
          index++; animatedRenderQuestion(index);
          return;
        }

        const tagCounts = {};
        QUIZ.forEach((q, i)=>{
          const selId = answers[i];
          if(!selId) return;
          const opt = q.options.find(o=>o.id === selId);
          if(!opt) return;
          tagCounts[opt.tag] = (tagCounts[opt.tag] || 0) + 1;
        });
        const topTag = Object.keys(tagCounts).sort((a,b)=>tagCounts[b]-tagCounts[a])[0] || 'no-selection';
        localStorage.setItem('quiz_result', topTag);
        window.location.href = 'result.html';
    });

    // Initial render
    renderQuestion(index);
    // The section is visible by default in quiz.html, no need to remove 'hidden'
    
  } else if (document.getElementById('results')) {
    // This is the results page
    const loadingSection = document.getElementById('loading');
    const resultsSection = document.getElementById('results');
    const recommendationsEl = document.getElementById('recommendations');
    const retakeBtn = document.getElementById('retake-btn');
    const backToQuizBtn = document.getElementById('back-to-quiz');

    function renderResults(tag){
      const map = {
        classic: {title:'Classic Gold Picks', desc:'Timeless yellow-gold pieces with elegant silhouettes.' , items:['Gold Hoop Earrings','Solitaire Pendant','Stackable Band'], img: 'https://narayandas.co.in/wp-content/uploads/2023/12/CR0A0109a.jpg'},
        modern: {title:'Modern Silver & White Gold', desc:'Minimal, cool-toned pieces with clean lines.' , items:['Bar Necklace','Huggie Earrings','Open Ring'], img:'https://southindiajewels.com/wp/wp-content/uploads/2019/11/Modern-Gold-Necklace-From-Azvavows-1024x1024.jpg'},
        romantic: {title:'Romantic Rose Gold', desc:'Warm rose gold with soft details and gemstones.' , items:['Rose Gold Locket','Pearl Necklace','Delicate Ring'], img: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
        eclectic: {title:'Eclectic Mixed Metals', desc:'Bold mixes of metals and textures for a unique look.' , items:['Mixed Chain Necklace','Layered Bracelet Set','Statement Ring'], img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlry2dVYYzb4saKHEdXve4AgJNWnxfED8GCg&s'},
        minimal: {title:'Minimalist Collection', desc:'Understated pieces for everyday elegance.' , items:['Slim Band','Tiny Studs','Minimal Pendant'], img: 'https://i0.wp.com/ares.lt/wp-content/uploads/2025/07/Add-a-heading-11-1.jpg?resize=960%2C960&ssl=1'},
        statement: {title:'Statement Collection', desc:'Eye-catching, sculptural pieces to stand out.' , items:['Chandelier Earrings','Cuff Bracelet','Bold Cocktail Ring'], img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRlUvkBEr6boidLl0e6d8vCESBsn2bA54Cpg&s'},
        balanced: {title:'Balanced Styles', desc:'Versatile pieces that work with many looks.' , items:['https://cdn.shopify.com/s/files/1/0259/0713/files/freepik__the-style-is-candid-image-photography-with-natural__76801_600x600.png?v=1757916565','Layered Necklace','Classic Hoop Earrings'], img: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
        trendy: {title:'Trend-forward Picks', desc:'On-trend styles and seasonal favorites.' , items:['Pearl Trend Earrings','Charm Necklace','Colored Gem Ring'], img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVanihCHBMTjcps28rkvutCUH6xoLsO-YNdA&s'},
        neutral: {title:'Neutral Gems', desc:'Clear stones and diamonds for classic sparkle.' , items:['Diamond Studs','Tennis Bracelet','Solitaire Ring'], img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdFtBDTYt6C_ezO7RdlpDgkQ2Z_z5l4kexgw&s'},
        cool: {title:'Cool-toned Gems', desc:'Sapphire-inspired pieces with cool hues.' , items:['Blue Gem Pendant','Sapphire Halo Ring','Blue Topaz Studs'], img: 'https://images.unsplash.com/photo-1604237841120-03b86c813a82?q=80&w=2942&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
        earthy: {title:'Earthy Gemstone Picks', desc:'Green and organic tones for natural elegance.' , items:['Emerald Pendant','Tourmaline Ring','Green Gem Studs'], img: 'https://images.unsplash.com/photo-1600171542914-a745338510e9?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
        warm: {title:'Warm Gemstone Picks', desc:'Warm-toned stones that feel vivid and rich.' , items:['Ruby Accent Ring','Garnet Necklace','Warm Gem Bracelet'], img: 'https://images.unsplash.com/photo-1598518478919-56272b5b35b1?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
        budget: {title:'Budget-friendly Options', desc:'Affordable yet stylish choices under $100.' , items:['Plated Hoop','Cubic Zirconia Ring','Fashion Bracelet'], img: 'https://images.unsplash.com/photo-1628211039755-f210a56e938e?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
        mid: {title:'Mid-range Favorites', desc:'Quality pieces in the $100–$500 range.' , items:['Sterling Necklace','Gold-fill Ring','Semi-precious Bracelet'], img: 'https://images.unsplash.com/photo-1592839935991-c167ac53f86b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
        premium: {title:'Premium Collection', desc:'Higher-end craftsmanship and gemstones.' , items:['Gold Band','Gemstone Pendant','Designer Earrings'], img: 'https://images.unsplash.com/photo-1598518478919-56272b5b35b1?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
        luxury: {title:'Luxury Selections', desc:'Fine jewelry and investment pieces.' , items:['Diamond Necklace','Platinum Ring','Luxury Bracelet'], img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZsvLfbgFCsN_y1dFxG71TTi_qTEHbf7QYSw&s'},
        'no-selection': {title:'No Selection', desc:'No recommendations — try retaking the quiz.', items:[], img: 'https://images.unsplash.com/photo-1516627145463-9e4a55bcb5d7?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
      };

      const rec = map[tag] || map['no-selection'];
      document.getElementById('results-title').textContent = rec.title;
      document.getElementById('results-desc').textContent = rec.desc;
      recommendationsEl.innerHTML = '';

      const card = document.createElement('div');
      card.className = 'result-card';
      
      let itemsHTML = '';
      rec.items.forEach(item => {
        itemsHTML += `<li>${item}</li>`;
      });

      card.innerHTML = `
        <img src="${rec.img}" alt="${rec.title}" class="result-card-img">
        <div class="result-card-content">
            <h3 class="result-card-title">Your Recommendation</h3>
            <ul class="result-card-items">
                ${itemsHTML}
            </ul>
        </div>
      `;
      
      recommendationsEl.appendChild(card);
    }

    const topTag = localStorage.getItem('quiz_result');
    setTimeout(()=>{
      loadingSection.classList.add('hidden');
      renderResults(topTag);
      resultsSection.classList.remove('hidden');
    }, 900);

    retakeBtn.addEventListener('click', ()=>{
      localStorage.removeItem('quiz_result');
      window.location.href = 'index.html';
    });
    backToQuizBtn.addEventListener('click', ()=>{
      window.location.href = 'quiz.html';
    });
  }

});
