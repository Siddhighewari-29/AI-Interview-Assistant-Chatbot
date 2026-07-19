const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const typing = document.getElementById("typing");
const themeBtn = document.getElementById("themeBtn");



sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        sendMessage();
    }
});

function sendMessage(){

  const message = userInput.value.trim();

  if(message === ""){
    return;
  }

  // FEMALE VOICE FUNCTION

function speakReply(text){

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = "en-US";
  speech.rate = 1;
  speech.pitch = 1.2;

  const voices = window.speechSynthesis.getVoices();

  // Windows female voice
  speech.voice = voices.find(
      voice => voice.name.includes("Zira")
  );

  window.speechSynthesis.speak(speech);
}

  // USER MESSAGE

  const userMsg = document.createElement("div");

  userMsg.classList.add("message","user");

  userMsg.innerText = message;

  chatBox.appendChild(userMsg);

  userInput.value = "";

  // Typing Show

  typing.style.display = "block";

  // BOT REPLY

  setTimeout(() => {

    typing.style.display = "none";

    const botMsg = document.createElement("div");

    botMsg.classList.add("message","bot");

    let reply = "";

  // ===========================
if(message.toLowerCase().includes("what is html")){

reply = "HTML stands for HyperText Markup Language. It is the standard markup language used to create the structure of web pages. HTML uses tags to organize content such as headings, paragraphs, images, tables, and forms. It works together with CSS for styling and JavaScript for adding interactivity. HTML is the foundation of every website.";

}

else if(message.toLowerCase().includes("what does html stand for") || message.toLowerCase().includes("html stand for")){

reply = "HTML stands for HyperText Markup Language. It is used to create and structure web pages using different HTML tags. Every website on the internet is built using HTML as its basic foundation. It is simple, easy to learn, and supported by all modern web browsers.";

}

else if(message.toLowerCase().includes("who developed html")){

reply = "HTML was developed by Tim Berners-Lee in 1991. He is also known as the inventor of the World Wide Web. HTML was created to make sharing information on the internet easier. Today, HTML is maintained by the WHATWG and supported by all major browsers.";

}

else if(message.toLowerCase().includes("latest version of html")){

reply = "The latest version of HTML is HTML5. It introduced many new features such as semantic tags, audio, video, canvas, SVG, local storage, and improved form controls. HTML5 helps developers build modern, responsive, and interactive websites. It is the current standard used in web development.";

}

else if(message.toLowerCase().includes("difference between html and html5")){

reply = "HTML5 is the latest version of HTML with many advanced features. HTML5 supports audio, video, canvas, local storage, and semantic elements without external plugins. Older HTML versions had limited multimedia support. HTML5 also provides better performance, accessibility, and mobile compatibility.";

}

else if(message.toLowerCase().includes("what is a tag")){

reply = "A tag is a keyword enclosed within angle brackets, such as <p> or <h1>. Tags tell the browser how to display different types of content. Most HTML tags have opening and closing tags. Tags are the basic building blocks of every HTML document.";

}

else if(message.toLowerCase().includes("what is an element")){

reply = "An HTML element consists of an opening tag, content, and a closing tag. For example, <p>Hello</p> is a paragraph element. Some elements, like <br> and <img>, do not require closing tags. Elements help organize and display webpage content.";

}

else if(message.toLowerCase().includes("difference between tag and element")){

reply = "A tag is the markup enclosed in angle brackets, while an element includes the opening tag, content, and closing tag together. For example, <h1> is a tag, while <h1>Welcome</h1> is an element. Elements represent complete HTML components. Tags are only a part of an element.";

}

else if(message.toLowerCase().includes("what is an attribute")){

reply = "An attribute provides additional information about an HTML element. Attributes are written inside the opening tag. Examples include id, class, src, href, and alt. They help control the behavior and appearance of HTML elements.";

}

else if(message.toLowerCase().includes("opening and closing tags")){

reply = "Most HTML elements have an opening tag and a closing tag. The opening tag marks the beginning of an element, while the closing tag ends it using a forward slash. For example, <p> is the opening tag and </p> is the closing tag. Together they define the content inside the element.";

}

else if(message.toLowerCase().includes("empty elements") || message.toLowerCase().includes("void elements")){

reply = "Empty elements are HTML elements that do not contain any content and do not need closing tags. Examples include <br>, <hr>, <img>, <input>, and <meta>. These tags perform a specific task without enclosing any text. They are also called void elements.";

}

else if(message.toLowerCase().includes("nesting in html")){

reply = "Nesting means placing one HTML element inside another element. Proper nesting keeps the HTML document well structured and easy to understand. Incorrect nesting may cause display or validation issues. Following proper nesting improves code quality and readability.";

}

else if(message.toLowerCase().includes("basic structure of an html document")){

reply = "A basic HTML document contains DOCTYPE, html, head, title, and body tags. The head section stores metadata and the title of the webpage. The body section contains all visible content shown in the browser. This structure is required for every standard HTML page.";

}

else if(message.toLowerCase().includes("purpose of doctype") || message.toLowerCase().includes("doctype")){

reply = "The DOCTYPE declaration tells the browser which version of HTML is being used. It helps the browser render the webpage correctly using standard mode. In HTML5, the declaration is simply <!DOCTYPE html>. Without it, browsers may enter quirks mode and display pages incorrectly.";

}

else if(message.toLowerCase().includes("what is the html tag")){

reply = "The html tag is the root element of every HTML document. It contains all other HTML elements, including the head and body sections. Everything inside the webpage is written within this tag. It defines the beginning and end of the HTML document.";

}

else if(message.toLowerCase().includes("what is the head tag")){

reply = "The head tag contains metadata about the webpage that is not directly visible to users. It includes the title, meta tags, CSS links, JavaScript files, and icons. Browsers use this information while loading the page. The head section improves SEO and webpage functionality.";

}

else if(message.toLowerCase().includes("what is the body tag")){

reply = "The body tag contains all the visible content displayed on a webpage. Headings, paragraphs, images, forms, tables, videos, and buttons are placed inside the body. Everything users interact with appears in this section. It is the main content area of the webpage.";

}

else if(message.toLowerCase().includes("difference between head and body")){

reply = "The head section stores metadata, page title, CSS links, JavaScript files, and other information that is not directly displayed. The body section contains all visible webpage content. Users interact only with the body section. Both sections are essential parts of an HTML document.";

}

else if(message.toLowerCase().includes("what is the title tag")){

reply = "The title tag defines the title of the webpage shown on the browser tab. It is placed inside the head section of the HTML document. Search engines also use the title for search results. A meaningful title improves SEO and user experience.";

}

else if(message.toLowerCase().includes("meta tags")){

reply = "Meta tags provide information about a webpage to browsers and search engines. They are placed inside the head section of an HTML document. Meta tags define character encoding, viewport settings, keywords, descriptions, and author details. They improve SEO and mobile responsiveness.";

}

else if(message.toLowerCase().includes("difference between b and strong")){

reply = "The b tag makes text bold for visual appearance only. The strong tag also makes text bold but gives semantic importance to the content. Screen readers recognize the strong tag as important information. Therefore, strong is recommended when the text has meaning or emphasis.";

}

else if(message.toLowerCase().includes("difference between i and em")){

reply = "The i tag displays text in italic style without adding any special meaning. The em tag also displays italic text but indicates emphasis on the content. Screen readers treat em as emphasized text. Therefore, em is preferred for meaningful emphasis.";

}

else if(message.toLowerCase().includes("difference between u and ins")){

reply = "The u tag simply underlines text for presentation purposes. The ins tag represents inserted or newly added content in a document. Browsers usually display ins with an underline. The ins tag provides semantic meaning while u is mainly for styling.";

}

else if(message.toLowerCase().includes("difference between del and strike")){

reply = "The del tag indicates deleted content and has semantic meaning. The strike tag was used to draw a line through text but is obsolete in HTML5. Browsers may still support strike, but del is the recommended choice. Using del improves accessibility and document meaning.";

}

else if(message.toLowerCase().includes("sup and sub")){

reply = "The sup tag displays superscript text slightly above the normal line, such as x². The sub tag displays subscript text slightly below the normal line, such as H₂O. These tags are commonly used in mathematics and chemistry. They improve the readability of scientific and technical content.";

}

else if(message.toLowerCase().includes("difference between br and hr")){

reply = "The br tag is used to insert a single line break within the content. The hr tag creates a horizontal line that separates different sections of a webpage. The br tag does not display any visible line, while hr displays a horizontal rule. Both are empty HTML elements and do not require closing tags.";

}

else if(message.toLowerCase().includes("what is the pre tag") || message.toLowerCase().includes("what is pre")){

reply = "The pre tag is used to display preformatted text exactly as it is written in the HTML file. It preserves spaces, tabs, and line breaks. It is commonly used for displaying source code, poems, and formatted text. Browsers usually display preformatted text in a monospace font.";

}

else if(message.toLowerCase().includes("what is the code tag") || message.toLowerCase().includes("what is code tag")){

reply = "The code tag is used to display programming code or technical text. It usually appears in a monospace font for better readability. The code tag only changes the presentation of the text and does not execute the code. It is commonly used in programming tutorials and documentation.";

}

else if(message.toLowerCase().includes("difference between div and span")){

reply = "The div tag is a block-level element that starts on a new line and is used to group larger sections of content. The span tag is an inline element used to style or group small portions of text within a line. Div is mainly used for layouts, while span is used for styling specific text. Both are non-semantic elements.";

}

else if(message.toLowerCase().includes("block and inline elements")){

reply = "Block elements occupy the full width of the page and always start on a new line. Examples include div, p, h1, and section. Inline elements occupy only the required width and stay within the same line. Examples include span, a, strong, and em.";

}

else if(message.toLowerCase().includes("types of lists")){

reply = "HTML provides three types of lists. They are Ordered List (ol), Unordered List (ul), and Description List (dl). Ordered lists display items with numbers, unordered lists display bullet points, and description lists are used for terms and their definitions. Lists help organize information clearly.";

}

else if(message.toLowerCase().includes("ordered and unordered lists")){

reply = "An ordered list displays items using numbers or letters and is created with the ol tag. An unordered list displays items using bullet points and is created with the ul tag. Ordered lists are used when sequence is important, while unordered lists are used when order does not matter. Both use the li tag for list items.";

}

else if(message.toLowerCase().includes("definition list") || message.toLowerCase().includes("description list")){

reply = "A Description List is created using the dl tag. It contains dt tags for terms and dd tags for their descriptions. It is commonly used for glossaries, dictionaries, and FAQs. This type of list is different from ordered and unordered lists.";

}

else if(message.toLowerCase().includes("difference between ul ol and dl")){

reply = "The ul tag creates an unordered list with bullet points. The ol tag creates an ordered list with numbers or letters. The dl tag creates a description list with terms and their explanations. Each list type is used for different purposes depending on the content.";

}

else if(message.toLowerCase().includes("nested lists")){

reply = "A nested list means placing one list inside another list. It is used to create subcategories or hierarchical information. HTML allows both ordered and unordered lists to be nested. Nested lists improve the organization and readability of content.";

}

else if(message.toLowerCase().includes("hyperlinks") || message.toLowerCase().includes("create hyperlinks")){

reply = "Hyperlinks are created using the anchor tag, represented by the letter a. The href attribute specifies the destination URL of the link. Hyperlinks allow users to navigate between web pages and websites. They are one of the most important features of HTML.";

}

else if(message.toLowerCase().includes("absolute and relative urls")){

reply = "An absolute URL contains the complete web address including the protocol and domain name. A relative URL specifies only the file path relative to the current webpage. Absolute URLs are commonly used for external websites, while relative URLs are used within the same project. Relative URLs make projects easier to maintain.";

}

else if(message.toLowerCase().includes("target attribute")){

reply = "The target attribute specifies where a linked document should open. It is used with the anchor tag. Common values include _self, _blank, _parent, and _top. The default value is _self, which opens the page in the same browser tab.";

}

else if(message.toLowerCase().includes("target='_blank'") || message.toLowerCase().includes("_blank")){

reply = "The value _blank opens the linked webpage in a new browser tab or window. It allows users to keep the current page open while visiting another page. It is commonly used for external links. Developers often use rel='noopener noreferrer' along with _blank for better security.";

}

else if(message.toLowerCase().includes("email and phone links")){

reply = "Email links are created using the mailto protocol, while phone links use the tel protocol. Clicking an email link opens the default email application. Clicking a phone link opens the dialer on supported devices. These links improve user convenience and communication.";

}

else if(message.toLowerCase().includes("anchor link")){

reply = "An anchor link allows users to jump directly to a specific section of the same webpage. It uses the href attribute with an element's id. Anchor links improve navigation on long web pages. They are commonly used in documentation and FAQ pages.";

}

else if(message.toLowerCase().includes("insert an image")){

reply = "Images are inserted using the img tag. The src attribute specifies the image location, while the alt attribute provides alternative text if the image cannot be displayed. Images improve the visual appearance of a webpage. The img tag is an empty HTML element.";

}

else if(message.toLowerCase().includes("alt attribute")){

reply = "The alt attribute provides alternative text for an image if it cannot be loaded. It also helps visually impaired users who use screen readers. Search engines use the alt text to understand image content. Writing meaningful alt text improves accessibility and SEO.";

}

else if(message.toLowerCase().includes("difference between alt and title")){

reply = "The alt attribute provides alternative text when an image cannot be displayed and is important for accessibility. The title attribute displays a tooltip when the user hovers over an element. Alt describes the content of the image, while title provides additional information. Both serve different purposes.";

}

else if(message.toLowerCase().includes("image formats")){

reply = "Common image formats supported in HTML include JPEG, PNG, GIF, SVG, WebP, and AVIF. JPEG is suitable for photographs, while PNG supports transparency. SVG is used for scalable vector graphics, and WebP provides better compression. Choosing the right format improves website performance.";

}

else if(message.toLowerCase().includes("image maps")){

reply = "Image maps allow different clickable areas within a single image. They are created using the map and area tags. Each area can link to a different webpage or resource. Image maps are useful for diagrams, maps, and interactive images.";

}

else if(message.toLowerCase().includes("create a table")){

reply = "HTML tables are created using the table tag along with tr, th, and td tags. The tr tag defines a table row, th defines a header cell, and td defines a data cell. Tables are used to display structured information in rows and columns. Modern web layouts should use CSS instead of tables.";

}

else if(message.toLowerCase().includes("difference between th and td")){

reply = "The th tag defines a table header cell, while the td tag defines a normal data cell. Header cells are usually displayed in bold and centered by default. The th tag improves accessibility because screen readers recognize it as a heading. Both are placed inside table rows.";

}

else if(message.toLowerCase().includes("rowspan and colspan")){

reply = "The rowspan attribute allows a table cell to span multiple rows. The colspan attribute allows a table cell to span multiple columns. These attributes help create complex table layouts. They are commonly used in reports, schedules, and data tables.";

}

else if(message.toLowerCase().includes("thead tbody and tfoot")){

reply = "The thead tag groups the header section of a table. The tbody tag contains the main table data, while the tfoot tag contains the footer section. These tags improve table structure and readability. They also help browsers and screen readers understand table content.";

}

else if(message.toLowerCase().includes("why should tables not be used for page layout")){

reply = "Tables are designed to display tabular data, not to create webpage layouts. Using tables for layouts makes the HTML code difficult to read and maintain. CSS provides better layout techniques such as Flexbox and Grid. Modern websites use CSS layouts because they are responsive, faster, and easier to manage.";

}

else if(message.toLowerCase().includes("what is a form")){

reply = "A form is used to collect user information such as name, email, password, and phone number. HTML forms are created using the form tag. Forms contain input fields, buttons, checkboxes, radio buttons, and other controls. The collected data is sent to the server for processing.";

}

else if(message.toLowerCase().includes("difference between get and post")){

reply = "GET sends data through the URL and is mainly used to retrieve information from the server. POST sends data inside the request body, making it more secure for sensitive information. GET has size limitations, while POST can send larger amounts of data. Login forms usually use POST for better security.";

}

else if(message.toLowerCase().includes("action attribute")){

reply = "The action attribute specifies the URL where the form data will be sent after submission. It is written inside the form tag. When the user clicks the submit button, the browser sends the form data to the specified location. Without the action attribute, the form submits to the current page.";

}

else if(message.toLowerCase().includes("method attribute")){

reply = "The method attribute specifies how form data is sent to the server. The two commonly used methods are GET and POST. GET appends data to the URL, while POST sends data in the request body. Choosing the correct method depends on the application requirements.";

}

else if(message.toLowerCase().includes("input types")){

reply = "HTML provides many input types such as text, password, email, number, date, file, radio, checkbox, color, range, search, tel, url, and submit. Each input type is designed for a specific purpose. HTML5 introduced many new input types for better validation. These improve user experience and reduce JavaScript validation.";

}

else if(message.toLowerCase().includes("difference between input and textarea")){

reply = "The input tag is mainly used for single-line user input. The textarea tag is used for multi-line text such as comments or messages. Textarea allows users to enter larger amounts of text. Both are commonly used in HTML forms.";

}

else if(message.toLowerCase().includes("difference between checkbox and radio")){

reply = "Checkboxes allow users to select multiple options at the same time. Radio buttons allow users to select only one option from a group. Checkboxes are commonly used for hobbies or skills, while radio buttons are used for gender or payment methods. Both are created using the input tag.";

}

else if(message.toLowerCase().includes("label tag")){

reply = "The label tag provides a descriptive text for form elements such as text boxes and checkboxes. It improves accessibility and user experience. Clicking on the label automatically selects or focuses the associated input field. Labels are connected using the for attribute.";

}

else if(message.toLowerCase().includes("for attribute")){

reply = "The for attribute is used inside the label tag to connect it with an input field. Its value should match the id of the input element. This allows users to click on the label to activate the input. It improves accessibility and usability.";

}

else if(message.toLowerCase().includes("fieldset")){

reply = "The fieldset tag is used to group related form elements together. It draws a border around the grouped controls. This makes forms easier to understand and organize. Fieldset is commonly used with the legend tag.";

}

else if(message.toLowerCase().includes("legend tag")){

reply = "The legend tag provides a caption for a fieldset. It describes the purpose of the grouped form elements. Browsers display the legend at the top of the fieldset border. It improves readability and accessibility.";

}

else if(message.toLowerCase().includes("difference between select and datalist")){

reply = "The select element displays a fixed dropdown list from which users choose one option. The datalist element provides suggestions while still allowing users to type their own value. Select restricts users to predefined options. Datalist offers both flexibility and autocomplete functionality.";

}

else if(message.toLowerCase().includes("autocomplete")){

reply = "The autocomplete attribute allows browsers to remember and suggest previously entered values. It saves users from typing the same information repeatedly. It is commonly used for names, email addresses, and contact details. Autocomplete improves user convenience and speeds up form filling.";

}

else if(message.toLowerCase().includes("placeholder")){

reply = "The placeholder attribute displays temporary hint text inside an input field. It disappears when the user starts typing. Placeholder helps users understand what information should be entered. It should not be used as a replacement for labels.";

}

else if(message.toLowerCase().includes("difference between placeholder and value")){

reply = "Placeholder shows temporary hint text that disappears when the user types. Value sets the default content already present inside the input field. Placeholder is used for guidance, while value stores actual data. Both serve different purposes in HTML forms.";

}

else if(message.toLowerCase().includes("difference between required and readonly")){

reply = "The required attribute makes a field mandatory before form submission. The readonly attribute prevents users from editing the field but still allows its value to be submitted. Required ensures data entry, while readonly protects existing information. Both improve form validation.";

}

else if(message.toLowerCase().includes("difference between readonly and disabled")){

reply = "A readonly field cannot be edited but its value is submitted with the form. A disabled field cannot be edited or selected, and its value is not submitted. Disabled elements also appear inactive in the browser. This is the main difference between the two attributes.";

}

else if(message.toLowerCase().includes("hidden input")){

reply = "A hidden input field stores information that users cannot see or modify directly. It is commonly used to send IDs, tokens, or session-related values to the server. Hidden fields do not appear on the webpage. They help transfer additional data during form submission.";

}

else if(message.toLowerCase().includes("semantic html")){

reply = "Semantic HTML uses meaningful tags that clearly describe the purpose of the content. Examples include header, footer, nav, section, article, and main. Semantic elements improve code readability, accessibility, and SEO. They also make websites easier to maintain.";

}

else if(message.toLowerCase().includes("why should semantic html be used")){

reply = "Semantic HTML makes webpages easier for developers, browsers, and search engines to understand. It improves accessibility for screen readers and helps search engines index content correctly. Semantic code is cleaner and more maintainable. It is considered a best practice in modern web development.";

}

else if(message.toLowerCase().includes("difference between div and section")){

reply = "The div tag is a generic container without any semantic meaning. The section tag represents a meaningful section of related content within a webpage. Search engines and screen readers understand the purpose of section better than div. Therefore, section is preferred when the content has a logical grouping.";

}

else if(message.toLowerCase().includes("difference between article and section")){

reply = "The article tag represents independent, self-contained content such as blog posts or news articles. The section tag groups related content within a webpage. An article can exist independently, while a section usually forms part of a larger page. Both are semantic HTML5 elements.";

}

else if(message.toLowerCase().includes("header tag")){

reply = "The header tag represents the introductory section of a webpage or a specific section. It usually contains the logo, navigation menu, heading, or search bar. A webpage can have multiple header elements. The header improves the structure of HTML documents.";

}

else if(message.toLowerCase().includes("footer tag")){

reply = "The footer tag represents the bottom section of a webpage or document. It usually contains copyright information, contact details, social media links, and useful navigation links. A webpage can have multiple footer elements. It improves webpage organization and semantic structure.";

}
else if(message.toLowerCase().includes("main tag")){

reply = "The main tag represents the primary content of a webpage. It contains the most important information that is directly related to the page. A webpage should have only one main element. It improves accessibility and helps search engines understand the page structure.";

}

else if(message.toLowerCase().includes("nav tag")){

reply = "The nav tag is used to define a section that contains navigation links. It usually includes menus, page links, or website navigation. The nav element helps users and search engines identify navigation areas. It is a semantic HTML5 element.";

}

else if(message.toLowerCase().includes("aside tag")){

reply = "The aside tag represents content that is related to the main content but not part of it. It is commonly used for sidebars, advertisements, related articles, or additional information. The aside element improves webpage organization. It is a semantic HTML5 element.";

}

else if(message.toLowerCase().includes("figure tag")){

reply = "The figure tag is used to group images, diagrams, illustrations, charts, or code snippets. It keeps media content together with its description. The figure element can be moved without affecting the main content. It improves semantic structure.";

}

else if(message.toLowerCase().includes("figcaption tag")){

reply = "The figcaption tag provides a caption or description for a figure element. It explains the related image, chart, or diagram. It improves accessibility and user understanding. The figcaption is always placed inside the figure element.";

}

else if(message.toLowerCase().includes("new features of html5")){

reply = "HTML5 introduced many modern features such as semantic elements, audio, video, canvas, SVG, local storage, session storage, geolocation, drag and drop, and improved form controls. It also supports responsive web development and multimedia without external plugins. HTML5 is faster, more secure, and mobile-friendly. It is the current standard for modern web development.";

}

else if(message.toLowerCase().includes("semantic tags in html5")){

reply = "Semantic tags describe the meaning of webpage content instead of only defining its appearance. Examples include header, footer, nav, main, article, section, aside, figure, and figcaption. These tags improve SEO, accessibility, and code readability. They are widely used in modern web development.";

}

else if(message.toLowerCase().includes("audio tag")){

reply = "The audio tag is used to embed sound files into a webpage. It supports formats such as MP3, WAV, and OGG. HTML5 allows audio playback without external plugins. Developers can add controls like play, pause, and volume using the controls attribute.";

}

else if(message.toLowerCase().includes("video tag")){

reply = "The video tag is used to embed videos directly into a webpage. It supports formats such as MP4, WebM, and OGG. HTML5 allows users to play videos without using external plugins. Developers can provide controls like play, pause, fullscreen, and volume.";

}

else if(message.toLowerCase().includes("source tag")){

reply = "The source tag specifies multiple media files for audio, video, or picture elements. Browsers automatically select the first supported file format. It improves compatibility across different browsers. Multiple source tags can be used within the same media element.";

}

else if(message.toLowerCase().includes("track tag")){

reply = "The track tag provides subtitles, captions, translations, or descriptions for video and audio content. It improves accessibility for users with hearing difficulties. Track files are usually stored in WebVTT format. It is commonly used in educational and streaming websites.";

}

else if(message.toLowerCase().includes("canvas tag")){

reply = "The canvas tag provides a drawing area where graphics can be created using JavaScript. It is used for games, animations, charts, image editing, and graphical applications. Canvas draws graphics pixel by pixel. It requires JavaScript to create and manipulate graphics.";

}

else if(message.toLowerCase().includes("what is svg")){

reply = "SVG stands for Scalable Vector Graphics. It is an XML-based format used to display vector graphics on web pages. SVG images can be resized without losing quality. It is commonly used for logos, icons, charts, and illustrations.";

}

else if(message.toLowerCase().includes("difference between svg and canvas")){

reply = "SVG is vector-based and each graphic element is part of the DOM, making it easy to edit individually. Canvas is pixel-based and draws graphics as a single image using JavaScript. SVG is ideal for icons and diagrams, while Canvas is better for games and animations. Both are important HTML5 graphics technologies.";

}

else if(message.toLowerCase().includes("localstorage")){

reply = "Local Storage is a Web Storage feature that stores data permanently inside the browser. The stored data remains available even after the browser is closed. It stores information as key-value pairs. Local Storage is commonly used for themes, preferences, and offline applications.";

}

else if(message.toLowerCase().includes("sessionstorage")){

reply = "Session Storage stores data only for the current browser session. The data is automatically removed when the browser tab is closed. It also stores information as key-value pairs. It is useful for temporary user data such as login sessions or form progress.";

}

else if(message.toLowerCase().includes("difference between localstorage and sessionstorage")){

reply = "Local Storage keeps data permanently until it is manually removed, while Session Storage keeps data only until the browser tab is closed. Both store data as key-value pairs inside the browser. Local Storage is suitable for long-term data, whereas Session Storage is used for temporary information. Both are part of the Web Storage API.";

}

else if(message.toLowerCase().includes("web storage")){

reply = "Web Storage is an HTML5 feature that allows browsers to store data locally. It includes Local Storage and Session Storage. Unlike cookies, Web Storage provides larger storage capacity and does not send data with every HTTP request. It improves website performance and user experience.";

}

else if(message.toLowerCase().includes("geolocation api")){

reply = "The Geolocation API allows websites to access the user's current geographical location with permission. It uses GPS, Wi-Fi, or network information to determine the location. It is commonly used in maps, food delivery, and ride-booking applications. User permission is always required before accessing location.";

}

else if(message.toLowerCase().includes("drag and drop api")){

reply = "The Drag and Drop API allows users to drag elements from one place and drop them into another. It improves user interaction and makes web applications more dynamic. It is commonly used for file uploads, dashboards, and task management systems. JavaScript handles the drag and drop events.";

}

else if(message.toLowerCase().includes("web worker")){

reply = "A Web Worker allows JavaScript to run background tasks without blocking the user interface. It improves website performance by performing heavy calculations in a separate thread. Users can continue interacting with the page while the background task runs. Web Workers are useful for data processing and large computations.";

}

else if(message.toLowerCase().includes("server-sent events") || message.toLowerCase().includes("sse")){

reply = "Server-Sent Events allow a server to send automatic updates to the browser over a single HTTP connection. The communication is one-way from server to client. It is commonly used for live news feeds, stock prices, and notifications. SSE is simpler than WebSocket for one-way communication.";

}

else if(message.toLowerCase().includes("websocket")){

reply = "WebSocket is a communication protocol that enables two-way communication between the client and the server. Unlike HTTP, it keeps the connection open for real-time data exchange. It is commonly used in chat applications, online gaming, and live trading systems. WebSocket provides faster communication with lower latency.";

}

else if(message.toLowerCase().includes("offline storage")){

reply = "Offline Storage allows web applications to store data locally so they can continue working without an internet connection. HTML5 supports offline functionality using technologies such as Local Storage, IndexedDB, and Service Workers. It improves user experience in slow or disconnected networks. Many Progressive Web Apps use offline storage.";

}

else if(message.toLowerCase().includes("indexeddb")){

reply = "IndexedDB is a client-side NoSQL database built into modern web browsers. It stores large amounts of structured data efficiently. Unlike Local Storage, IndexedDB supports complex queries and transactions. It is commonly used in offline applications, large datasets, and Progressive Web Apps.";

}

else if(message.toLowerCase().includes("global attributes")){

reply = "Global attributes are attributes that can be used with almost every HTML element. Examples include id, class, style, title, hidden, tabindex, lang, dir, and draggable. These attributes provide additional information or functionality to HTML elements. They make HTML more flexible and reusable. Global attributes are supported throughout HTML5.";

}

else if(message.toLowerCase().includes("data-* attribute") || message.toLowerCase().includes("data attribute")){

reply = "The data-* attribute is used to store custom data inside HTML elements. Developers can access this data using JavaScript without affecting the page layout. It is useful for storing IDs, product details, user information, and application settings. Data attributes improve code organization and flexibility. They are widely used in modern web applications.";

}

else if(message.toLowerCase().includes("contenteditable attribute") || message.toLowerCase().includes("contenteditable")){

reply = "The contenteditable attribute allows users to edit the content of an HTML element directly in the browser. When set to true, the element becomes editable without creating input fields. It is commonly used in text editors and note-taking applications. JavaScript can save the edited content to a database. This feature improves user interaction.";

}

else if(message.toLowerCase().includes("draggable attribute") || message.toLowerCase().includes("draggable")){

reply = "The draggable attribute specifies whether an HTML element can be dragged by the user. It accepts true or false as values. JavaScript is used to handle drag and drop events after enabling this attribute. It is commonly used in task management systems, file uploads, and dashboard applications. This feature improves user experience.";

}

else if(message.toLowerCase().includes("spellcheck attribute") || message.toLowerCase().includes("spellcheck")){

reply = "The spellcheck attribute tells the browser whether spelling mistakes should be checked in editable text. It accepts true or false as values. Browsers highlight incorrect words automatically when spellcheck is enabled. It is useful for textareas, comments, emails, and forms. This improves the quality of user input.";

}

else if(message.toLowerCase().includes("tabindex attribute") || message.toLowerCase().includes("tabindex")){

reply = "The tabindex attribute controls the order in which users move between elements using the Tab key. It improves keyboard navigation and accessibility. A value of 0 follows the normal tab order, while positive values define a custom order. A value of -1 removes the element from normal keyboard navigation. It is useful for accessible web applications.";

}

else if(message.toLowerCase().includes("accesskey attribute") || message.toLowerCase().includes("accesskey")){

reply = "The accesskey attribute assigns a keyboard shortcut to an HTML element. Users can activate the element using a specific key combination depending on the browser and operating system. It improves accessibility and navigation speed. Access keys are commonly used for important buttons or links. Developers should avoid assigning conflicting shortcut keys.";

}

else if(message.toLowerCase().includes("iframe")){

reply = "An iframe is used to display another HTML page or external website inside the current webpage. It is created using the iframe tag. Iframes are commonly used for embedding Google Maps, YouTube videos, and external web pages. They allow multiple web documents to appear within one page. Developers should use iframes carefully for security reasons.";

}

else if(message.toLowerCase().includes("security risks of iframes") || message.toLowerCase().includes("iframe security")){

reply = "Iframes can introduce security risks such as clickjacking, malicious content, and cross-site attacks if not used properly. Developers should only embed trusted websites inside iframes. The sandbox attribute can be used to restrict iframe permissions. Proper security headers also help reduce risks. Secure iframe usage protects users and applications.";

}

else if(message.toLowerCase().includes("difference between iframe and embed")){

reply = "The iframe tag is used to display an entire HTML document inside another webpage. The embed tag is mainly used to display external resources such as PDF files, multimedia, or plugins. Iframe supports full webpage interaction, while embed focuses on displaying media content. Both are useful but serve different purposes. Choosing the correct element depends on the type of content.";

}

else if(message.toLowerCase().includes("sandbox attribute") || message.toLowerCase().includes("sandbox")){

reply = "The sandbox attribute is used with the iframe tag to improve security. It restricts what the embedded webpage is allowed to do, such as running scripts, submitting forms, or opening popups. Developers can selectively allow permissions using values like allow-scripts or allow-forms. Using sandbox helps protect websites from malicious content. It is considered a best practice when embedding third-party pages.";

}

else if(message.toLowerCase().includes("lazy loading")){

reply = "Lazy loading is a technique that loads images or other resources only when they are needed. Instead of loading everything when the page opens, resources are loaded as the user scrolls. This reduces page loading time and improves website performance. It also saves bandwidth and provides a better user experience. HTML5 supports lazy loading using the loading='lazy' attribute.";

}

else if(message.toLowerCase().includes("responsive image")){

reply = "A responsive image automatically adjusts its size according to different screen sizes and devices. It helps websites look good on desktops, tablets, and mobile phones. HTML5 provides features such as picture and srcset for responsive images. Responsive images improve performance by loading the most suitable image. They are an important part of modern responsive web design.";

}

else if(message.toLowerCase().includes("picture tag")){

reply = "The picture tag allows developers to provide multiple versions of an image for different screen sizes or resolutions. The browser automatically selects the most suitable image to display. It works together with source and img tags. The picture element improves responsive web design and website performance. It is widely used in modern websites.";

}

else if(message.toLowerCase().includes("difference between picture and img")){

reply = "The img tag displays only one image regardless of the screen size. The picture tag can contain multiple image sources and lets the browser choose the best one. Picture is mainly used for responsive web design. Img is simpler and suitable when only one image is needed. Picture provides better flexibility and performance.";

}

else if(message.toLowerCase().includes("srcset")){

reply = "The srcset attribute provides multiple image files with different resolutions or sizes. The browser automatically selects the most appropriate image based on the user's device and screen resolution. This improves website performance by avoiding unnecessary large downloads. Srcset is commonly used for responsive images. It works well with the img and picture elements.";

}

else if(message.toLowerCase().includes("loading='lazy'") || message.toLowerCase().includes("loading=\"lazy\"") || message.toLowerCase().includes("loading lazy")){

reply = "The loading='lazy' attribute tells the browser to delay loading an image or iframe until it is close to the visible area of the webpage. This reduces the initial page loading time. It also saves internet bandwidth and improves overall website performance. Lazy loading is especially useful for pages containing many images. It is supported by most modern browsers.";

}

else if(message.toLowerCase().includes("difference between id and class")){

reply = "The id attribute uniquely identifies a single HTML element on a webpage. A class attribute can be assigned to multiple elements for applying the same CSS styles or JavaScript behavior. Each id value should be unique, whereas the same class name can be reused many times. CSS uses # for id selectors and . for class selectors. Classes are commonly used for styling groups of elements.";

}
else if(message.toLowerCase().includes("multiple elements have the same id") || message.toLowerCase().includes("same id")){

reply = "No, multiple HTML elements should not have the same id. An id must be unique within a webpage. Using duplicate ids can cause JavaScript, CSS, and browser behavior to become unpredictable. If multiple elements need the same styling or functionality, use the class attribute instead. Following this rule improves code quality and accessibility.";

}

else if(message.toLowerCase().includes("multiple elements have the same class") || message.toLowerCase().includes("same class")){

reply = "Yes, multiple HTML elements can have the same class. Classes are designed to group similar elements together. A single CSS rule or JavaScript function can work on all elements with the same class name. This reduces code duplication and makes websites easier to maintain. Classes are widely used in modern web development.";

}

else if(message.toLowerCase().includes("why is the alt attribute important") || message.toLowerCase().includes("importance of alt")){

reply = "The alt attribute provides alternative text when an image cannot be displayed. It helps visually impaired users who use screen readers understand image content. Search engines also use alt text to understand images, which improves SEO. Every meaningful image should have a descriptive alt attribute. It improves both accessibility and user experience.";

}

else if(message.toLowerCase().includes("why should inline css be avoided") || message.toLowerCase().includes("avoid inline css")){

reply = "Inline CSS mixes content with presentation, making the code difficult to read and maintain. It cannot be reused across multiple pages, leading to code duplication. External CSS files provide better organization and faster website loading through browser caching. Using external stylesheets is considered a best practice in web development. It also improves teamwork and project maintenance.";

}

else if(message.toLowerCase().includes("semantic tags important for seo") || message.toLowerCase().includes("semantic html for seo")){

reply = "Semantic HTML helps search engines understand the structure and meaning of webpage content. Tags such as header, article, section, nav, and footer provide meaningful information. This improves search engine indexing and accessibility for screen readers. Semantic HTML also makes the code cleaner and easier to maintain. It is highly recommended for SEO-friendly websites.";

}

else if(message.toLowerCase().includes("difference between html xhtml and xml") || message.toLowerCase().includes("html xhtml xml")){

reply = "HTML is the standard markup language used to create web pages and is flexible in syntax. XHTML is a stricter version of HTML that follows XML rules, requiring properly closed and well-formed tags. XML is used to store and transport data rather than design web pages. HTML focuses on displaying content, while XML focuses on data. XHTML combines features of both HTML and XML.";

}

else if(message.toLowerCase().includes("difference between script in head and body") || message.toLowerCase().includes("script in head and body")){

reply = "A script placed inside the head section loads before the webpage content, which may delay page rendering unless async or defer is used. A script placed before the closing body tag loads after the HTML content, allowing the page to display faster. Modern websites often use defer in the head for better performance. Choosing the correct location improves user experience and page speed.";

}

else if(message.toLowerCase().includes("doctype is missing") || message.toLowerCase().includes("missing doctype")){

reply = "If the DOCTYPE declaration is missing, browsers may switch to Quirks Mode instead of Standards Mode. This can cause inconsistent rendering across different browsers. Layouts, CSS, and JavaScript behavior may not work as expected. Using <!DOCTYPE html> ensures that browsers follow modern HTML5 standards. It is recommended for every HTML document.";

}

else if(message.toLowerCase().includes("how do browsers render html") || message.toLowerCase().includes("browser render html")){

reply = "The browser first downloads the HTML document and builds the DOM tree. It then loads CSS to create the CSSOM and combines both to build the Render Tree. Finally, the browser calculates layouts and paints the webpage on the screen. JavaScript can modify the DOM dynamically after the page loads. This complete process is known as browser rendering.";

}

else if(message.toLowerCase().includes("improve html page performance") || message.toLowerCase().includes("html page performance")){

reply = "Website performance can be improved by minimizing HTML code, compressing images, using external CSS and JavaScript files, enabling lazy loading, and reducing HTTP requests. Browser caching and responsive images also improve speed. Clean semantic HTML helps browsers render pages efficiently. Faster websites provide a better user experience and improve SEO rankings.";

}

else if(message.toLowerCase().includes("aria attributes") || message.toLowerCase().includes("what are aria attributes")){

reply = "ARIA stands for Accessible Rich Internet Applications. ARIA attributes help screen readers understand interactive web elements that standard HTML cannot fully describe. They improve accessibility for users with disabilities. Examples include aria-label, aria-hidden, and aria-expanded. ARIA should be used only when semantic HTML alone is not sufficient.";

}

else if(message.toLowerCase().includes("viewport meta tag") || message.toLowerCase().includes("viewport")){

reply = "The viewport meta tag controls how a webpage is displayed on different screen sizes. It is essential for responsive web design. A common example is width=device-width, initial-scale=1. This allows webpages to fit properly on mobile devices. Without it, websites may appear zoomed out or incorrectly scaled.";

}

else if(message.toLowerCase().includes("charset") || message.toLowerCase().includes("character encoding")){

reply = "The charset meta tag specifies the character encoding used by the HTML document. UTF-8 is the most commonly used encoding because it supports almost every language and symbol. Correct character encoding prevents text from displaying incorrectly. It also improves browser compatibility. HTML5 recommends using UTF-8.";

}

else if(message.toLowerCase().includes("difference between async and defer") || message.toLowerCase().includes("async and defer")){

reply = "Both async and defer are used to load JavaScript files without blocking HTML parsing. Async executes the script immediately after it is downloaded, which may happen before HTML parsing finishes. Defer waits until the HTML document is fully parsed before executing the script. Defer is generally preferred for scripts that depend on the DOM. Both improve webpage performance.";

}

else if(message.toLowerCase().includes("custom data attributes") || message.toLowerCase().includes("custom data attribute")){

reply = "Custom data attributes use the data-* syntax to store extra information inside HTML elements. JavaScript can easily access these values using the dataset property. They are commonly used for product IDs, user information, and application settings. Data attributes keep HTML clean without creating custom attributes. They are fully supported in HTML5.";

}

else if(message.toLowerCase().includes("progressive enhancement")){

reply = "Progressive Enhancement is a web development strategy that starts with basic HTML content and gradually adds CSS and JavaScript features for capable browsers. This ensures that the website remains usable even if advanced features are unavailable. It improves accessibility, browser compatibility, and user experience. Progressive Enhancement is considered a best practice for modern web applications.";

}

else if(message.toLowerCase().includes("what is css")){

reply = "CSS stands for Cascading Style Sheets. It is used to style and design web pages by controlling colors, fonts, layouts, spacing, and animations. CSS works together with HTML to create attractive and responsive websites. It separates presentation from content, making websites easier to maintain. CSS is one of the core technologies of web development.";

}

else if(message.toLowerCase().includes("what does css stand for") || message.toLowerCase().includes("css stand for")){

reply = "CSS stands for Cascading Style Sheets. It is a stylesheet language used to describe how HTML elements should be displayed on a webpage. CSS controls the appearance of web pages without changing their content. It helps create responsive and visually appealing websites. Every modern website uses CSS for styling.";

}

else if(message.toLowerCase().includes("why is css used")){

reply = "CSS is used to improve the appearance of web pages. It controls colors, fonts, spacing, layouts, animations, and responsiveness. CSS separates design from HTML content, making websites easier to manage. It also improves code reusability by using external style sheets. Modern websites rely on CSS for professional user interfaces.";

}

else if(message.toLowerCase().includes("who developed css")){

reply = "CSS was proposed by Håkon Wium Lie in 1994. It was created to separate the presentation of web pages from their content. Later, CSS became a W3C standard and continued to evolve with new versions. Today CSS is supported by all modern browsers. It is one of the most important technologies in web development.";

}

else if(message.toLowerCase().includes("latest version of css")){

reply = "There is no official CSS4 version. Modern CSS is continuously updated through CSS Level 3 modules and newer specifications. New features are added gradually instead of releasing a completely new version. Developers simply refer to it as modern CSS or CSS3. All modern browsers support these latest CSS features.";

}

else if(message.toLowerCase().includes("advantages of css")){

reply = "CSS makes websites attractive, responsive, and easy to maintain. It reduces code duplication by allowing one stylesheet to control multiple pages. CSS improves website performance because browsers can cache external CSS files. It also provides better consistency across web pages. CSS simplifies web development and enhances user experience.";

}

else if(message.toLowerCase().includes("disadvantages of css")){

reply = "CSS may behave differently in older browsers due to compatibility issues. Large stylesheets can become difficult to manage without proper organization. Complex layouts may require advanced CSS knowledge. Debugging conflicting styles can sometimes be challenging. However, following best practices minimizes these problems.";

}

else if(message.toLowerCase().includes("different types of css") || message.toLowerCase().includes("types of css")){

reply = "There are three main types of CSS: Inline CSS, Internal CSS, and External CSS. Inline CSS is written inside the HTML element. Internal CSS is written inside the style tag in the head section. External CSS is stored in a separate .css file and linked to HTML. External CSS is the most recommended approach.";

}

else if(message.toLowerCase().includes("inline css")){

reply = "Inline CSS is written directly inside an HTML element using the style attribute. It affects only that specific element. It has the highest priority among the three types of CSS. However, excessive use of inline CSS makes the code difficult to maintain. It should only be used for small styling changes.";

}

else if(message.toLowerCase().includes("internal css")){

reply = "Internal CSS is written inside the style tag within the head section of an HTML document. It applies styles only to that particular webpage. Internal CSS is useful for single-page websites or testing styles. It keeps styling separate from HTML elements. For large projects, external CSS is preferred.";

}

else if(message.toLowerCase().includes("external css")){

reply = "External CSS is stored in a separate file with the .css extension and linked using the link tag. It allows the same stylesheet to be used across multiple web pages. This improves maintainability and reduces code duplication. Browsers can cache external CSS files, making websites load faster. External CSS is considered the best practice.";

}

else if(message.toLowerCase().includes("highest priority") || message.toLowerCase().includes("css priority")){

reply = "Inline CSS has the highest priority, followed by Internal CSS, and then External CSS. If multiple styles target the same element, CSS specificity and the cascade determine which style is applied. The !important rule can override normal priority rules. Understanding CSS priority helps avoid styling conflicts.";

}

else if(message.toLowerCase().includes("css rule")){

reply = "A CSS rule consists of a selector and a declaration block. The selector specifies which HTML element should be styled, while the declaration block contains property-value pairs. For example, h1 { color: blue; } is a CSS rule. CSS rules define the appearance of webpage elements. They are the foundation of every stylesheet.";

}

else if(message.toLowerCase().includes("css selector")){

reply = "A CSS selector is used to select HTML elements that need styling. Selectors target elements based on their name, class, id, attributes, or relationships. CSS applies styles only to the selected elements. Selectors make styling efficient and reusable. They are one of the most important concepts in CSS.";

}

else if(message.toLowerCase().includes("types of css selectors")){

reply = "CSS provides several types of selectors including Universal Selector, Element Selector, Class Selector, ID Selector, Group Selector, Attribute Selector, Pseudo-class Selector, and Pseudo-element Selector. Each selector is designed for a specific purpose. Using the correct selector makes the stylesheet cleaner and more efficient. CSS selectors are widely used for styling and JavaScript DOM manipulation.";

}

else if(message.toLowerCase().includes("universal selector")){

reply = "The Universal Selector is represented by an asterisk (*). It selects every HTML element on the webpage. It is commonly used to apply common styles such as margin, padding, or box-sizing to all elements. Developers often use it for CSS reset styles. Using it carefully improves consistency across the webpage.";

}

else if(message.toLowerCase().includes("element selector")){

reply = "An Element Selector selects HTML elements based on their tag name. For example, the selector p styles all paragraph elements, while h1 styles all heading elements. It is the simplest type of CSS selector. Element selectors are useful when the same style should apply to every occurrence of an HTML tag. They make CSS simple and easy to understand.";

}

else if(message.toLowerCase().includes("class selector")){

reply = "A Class Selector is used to style one or more HTML elements with the same class name. It is represented using a dot (.) followed by the class name. Multiple elements can share the same class. Class selectors are widely used in modern web development because they are reusable. They help keep CSS organized and maintainable.";

}

else if(message.toLowerCase().includes("id selector")){

reply = "An ID Selector is used to style a unique HTML element. It is represented using the hash symbol (#) followed by the id name. Every id value should be unique within a webpage. ID selectors have higher specificity than class selectors. They are commonly used for unique sections or JavaScript targeting.";

}

else if(message.toLowerCase().includes("group selector")){

reply = "A Group Selector allows multiple HTML elements to share the same CSS styles. Multiple selectors are separated using commas. This reduces code duplication and keeps the stylesheet shorter. Group selectors improve code readability and maintenance. They are useful when several elements require identical styling.";

}

else if(message.toLowerCase().includes("difference between class and id")){

reply = "A class can be assigned to multiple HTML elements, while an id should be unique for each element. Classes are represented using a dot (.) and ids are represented using a hash (#). Class selectors are mainly used for reusable styles, while ids are used for unique elements. ID selectors have higher specificity than class selectors. Both are important in CSS and JavaScript.";

}

else if(message.toLowerCase().includes("difference between div and span")){

reply = "The div element is a block-level element that occupies the full width of the page and starts on a new line. The span element is an inline element that occupies only the required width and stays within the same line. Div is commonly used for layouts, while span is used for styling small portions of text. Both are non-semantic HTML elements. CSS is frequently applied to both.";

}

else if(message.toLowerCase().includes("css comments")){

reply = "CSS comments are used to explain the code and improve readability. They are written between /* and */. Comments are ignored by browsers and do not affect webpage performance. Developers use comments to organize large stylesheets and describe important sections. Well-commented CSS is easier to maintain.";

}

else if(message.toLowerCase().includes("syntax of css") || message.toLowerCase().includes("css syntax")){

reply = "The basic syntax of CSS consists of a selector followed by a declaration block enclosed in curly braces. The declaration block contains one or more property-value pairs separated by semicolons. For example, h1 { color: blue; }. CSS syntax is simple and easy to learn. Correct syntax is important to avoid styling errors.";

}

else if(message.toLowerCase().includes("add css to html")){

reply = "CSS can be added to HTML in three ways: Inline CSS, Internal CSS, and External CSS. Inline CSS uses the style attribute, Internal CSS uses the style tag, and External CSS uses a separate stylesheet linked with the link tag. External CSS is the preferred method for large projects. It keeps HTML clean and improves maintainability.";

}

else if(message.toLowerCase().includes("css box model")){

reply = "The CSS Box Model describes how every HTML element is displayed as a rectangular box. It consists of Content, Padding, Border, and Margin. Understanding the Box Model is essential for controlling element size and spacing. Every HTML element follows the Box Model. It is one of the most important CSS concepts.";

}

else if(message.toLowerCase().includes("parts of the box model")){

reply = "The Box Model has four parts: Content, Padding, Border, and Margin. Content holds the actual text or image. Padding creates space inside the border, while Margin creates space outside the border. Together they determine the total size of an HTML element. Every web developer should understand these four components.";

}

else if(message.toLowerCase().includes("content in the box model")){

reply = "Content is the innermost part of the CSS Box Model. It contains the actual text, image, video, or other HTML content displayed inside an element. The width and height properties usually apply to the content area by default. Padding, border, and margin surround the content. The content area is where users interact with webpage information.";

}

else if(message.toLowerCase().includes("what is padding")){

reply = "Padding is the space between the content and the border of an HTML element. It increases the inner spacing without affecting neighboring elements. Padding can be applied individually to the top, right, bottom, and left sides. It improves readability and visual appearance. Padding is part of the CSS Box Model.";

}

else if(message.toLowerCase().includes("what is border")){

reply = "A border is a line drawn around the padding and content of an HTML element. CSS allows developers to control the border width, style, and color. Borders help separate elements visually and improve page design. Common border styles include solid, dashed, dotted, and double. Borders are an important part of the CSS Box Model.";

}

else if(message.toLowerCase().includes("what is margin")){

reply = "Margin is the space outside the border of an HTML element. It creates distance between neighboring elements without affecting the content inside the element. Margin can be applied individually to the top, right, bottom, and left sides. It helps create clean layouts and proper spacing. Margin is an important part of the CSS Box Model.";

}

else if(message.toLowerCase().includes("difference between margin and padding")){

reply = "Margin creates space outside an element, while padding creates space inside an element between the content and the border. Margin separates one element from another, whereas padding increases the space around the content. Padding affects the background color, but margin does not. Both are important for creating attractive webpage layouts. Understanding their difference is essential in CSS.";

}

else if(message.toLowerCase().includes("box-sizing")){

reply = "The box-sizing property controls how the width and height of an element are calculated. The default value is content-box, where padding and border are added outside the specified width and height. The border-box value includes padding and border within the specified dimensions. Using border-box makes layouts easier to manage. It is commonly used in modern web development.";

}

else if(message.toLowerCase().includes("difference between content-box and border-box")){

reply = "Content-box is the default box-sizing value where width and height apply only to the content area. Border-box includes the content, padding, and border within the specified width and height. Border-box makes responsive layouts easier because the total element size remains fixed. Most developers prefer border-box for modern websites. It simplifies CSS calculations.";

}

else if(message.toLowerCase().includes("what is outline")){

reply = "The outline property draws a line outside an element's border. Unlike borders, outlines do not affect the element's size or layout. They are commonly used to highlight focused input fields and buttons. CSS allows developers to customize the outline color, width, and style. Outlines improve accessibility and keyboard navigation.";

}

else if(message.toLowerCase().includes("css colors")){

reply = "CSS colors are used to define the text, background, border, and other visual elements of a webpage. Colors can be specified using names, HEX values, RGB, RGBA, HSL, and HSLA. Choosing appropriate colors improves readability and user experience. Modern CSS supports millions of color combinations. Good color selection makes websites attractive and professional.";

}

else if(message.toLowerCase().includes("different ways to specify colors") || message.toLowerCase().includes("ways to specify colors")){

reply = "CSS supports multiple ways to specify colors including color names, HEX values, RGB, RGBA, HSL, and HSLA. Each method has its own advantages depending on the project requirements. RGBA and HSLA also support transparency. Developers choose the format that best suits their design. All modern browsers support these color formats.";

}

else if(message.toLowerCase().includes("what is rgb")){

reply = "RGB stands for Red, Green, and Blue. Each color component ranges from 0 to 255, allowing millions of color combinations. For example, rgb(255, 0, 0) represents pure red. RGB is widely used in digital displays and web development. It does not support transparency.";

}

else if(message.toLowerCase().includes("what is rgba")){

reply = "RGBA stands for Red, Green, Blue, and Alpha. The Alpha value controls the transparency of a color and ranges from 0 to 1. For example, rgba(255, 0, 0, 0.5) creates a semi-transparent red color. RGBA is useful for overlays and modern UI designs. It provides better control over color transparency.";

}

else if(message.toLowerCase().includes("hex color")){

reply = "HEX color codes represent colors using hexadecimal values starting with the # symbol. A HEX color consists of six hexadecimal digits representing red, green, and blue components. For example, #FF0000 represents red. HEX values are widely used because they are simple and easy to read. They are fully supported by all modern browsers.";

}

else if(message.toLowerCase().includes("what is hsl")){

reply = "HSL stands for Hue, Saturation, and Lightness. Hue defines the color, saturation controls color intensity, and lightness controls brightness. HSL makes it easier to create different shades and color variations. It is often preferred by designers because it is more intuitive than RGB. Modern browsers fully support HSL colors.";

}

else if(message.toLowerCase().includes("what is hsla")){

reply = "HSLA stands for Hue, Saturation, Lightness, and Alpha. It works like HSL but also includes transparency through the Alpha value. The Alpha value ranges from 0 to 1. HSLA is useful for creating transparent backgrounds and UI effects. It combines the advantages of HSL with opacity control.";

}

else if(message.toLowerCase().includes("what is opacity")){

reply = "The opacity property controls the transparency level of an entire HTML element. Its value ranges from 0 to 1, where 0 is completely transparent and 1 is fully visible. Opacity affects the entire element including its text, images, and child elements. It is commonly used for hover effects and animations. CSS opacity creates smooth visual designs.";

}

else if(message.toLowerCase().includes("difference between opacity and rgba")){

reply = "The opacity property affects the transparency of the entire HTML element, including its content and child elements. RGBA changes the transparency of only a specific color, such as the background, while leaving the content fully visible. RGBA provides better control when only the background needs transparency. Opacity is simpler but affects everything inside the element. Choosing between them depends on the design requirement.";

}

else if(message.toLowerCase().includes("css units")){

reply = "CSS units are used to define the size of elements, text, spacing, and layouts. Common units include px, %, em, rem, vh, vw, vmin, and vmax. Some units are absolute while others are relative to the screen or parent element. Choosing the correct unit improves responsiveness and scalability. Modern responsive websites use a combination of different CSS units.";

}
else if(message.toLowerCase().includes("difference between px and %") || message.toLowerCase().includes("px and percentage")){

reply = "The px unit is an absolute unit that defines a fixed size, while the percentage (%) is a relative unit based on the size of the parent element. Pixels provide precise control over element dimensions. Percentage values automatically adjust according to the parent container. Percentage is commonly used for responsive layouts. Both units are widely used depending on the design requirements.";

}

else if(message.toLowerCase().includes("what is em")){

reply = "The em unit is a relative CSS unit based on the font size of the parent element. If the parent font size changes, the em value also changes. It is commonly used for spacing, padding, and typography. Nested elements may inherit and multiply em values. Developers should use em carefully to avoid unexpected sizing.";

}

else if(message.toLowerCase().includes("what is rem")){

reply = "The rem unit stands for Root EM and is based on the font size of the root HTML element. Unlike em, it does not depend on the parent element. This provides consistent sizing throughout the website. Rem is commonly used for responsive typography and spacing. Modern web developers often prefer rem over em.";

}

else if(message.toLowerCase().includes("difference between em and rem")){

reply = "The em unit is relative to the font size of its parent element, while rem is relative to the root HTML element. Em values can change unexpectedly in nested elements because they inherit parent sizes. Rem provides consistent sizing across the entire website. Most modern projects prefer rem for predictable layouts. Both units support responsive web design.";

}

else if(message.toLowerCase().includes("what is vh")){

reply = "VH stands for Viewport Height. One vh represents one percent of the browser window's height. For example, 100vh makes an element occupy the full height of the screen. VH is commonly used for full-screen banners and landing pages. It helps create responsive layouts without using fixed pixel values.";

}

else if(message.toLowerCase().includes("what is vw")){

reply = "VW stands for Viewport Width. One vw represents one percent of the browser window's width. For example, 100vw makes an element span the full width of the screen. VW is useful for responsive layouts and full-width sections. It automatically adjusts when the browser window is resized.";

}

else if(message.toLowerCase().includes("what is vmin")){

reply = "VMIN is a viewport-relative unit that uses the smaller value between the viewport's width and height. It is useful when elements should scale based on the smaller screen dimension. This helps maintain consistent proportions on different devices. VMIN is commonly used for responsive typography and scalable designs. It is supported by all modern browsers.";

}

else if(message.toLowerCase().includes("what is vmax")){

reply = "VMAX is a viewport-relative unit that uses the larger value between the viewport's width and height. It allows elements to grow based on the larger screen dimension. VMAX is useful for large backgrounds, banners, and responsive effects. It automatically adapts to different screen sizes. Modern browsers fully support this unit.";

}

else if(message.toLowerCase().includes("font-family")){

reply = "The font-family property specifies the typeface used to display text on a webpage. Developers can define multiple fonts as fallback options. Common examples include Arial, Verdana, Times New Roman, and Roboto. Choosing a suitable font improves readability and user experience. Web-safe fonts ensure compatibility across different devices.";

}

else if(message.toLowerCase().includes("font-size")){

reply = "The font-size property defines the size of text displayed on a webpage. It can be specified using units such as px, em, rem, percentage, or viewport units. Proper font size improves readability and accessibility. Responsive websites often use rem for scalable typography. Larger text enhances the user experience on different devices.";

}

else if(message.toLowerCase().includes("font-weight")){

reply = "The font-weight property controls the thickness or boldness of text. It accepts values such as normal, bold, bolder, lighter, or numeric values from 100 to 900. Higher values produce thicker text. Font weight helps emphasize important information. It is commonly used for headings and highlighted content.";

}

else if(message.toLowerCase().includes("font-style")){

reply = "The font-style property defines whether text appears in a normal, italic, or oblique style. Italic text is often used to emphasize words or quotations. Oblique is similar to italic but is created by slanting the normal font. This property improves the visual appearance of content. It is widely supported by all browsers.";

}

else if(message.toLowerCase().includes("line-height")){

reply = "The line-height property controls the vertical spacing between lines of text. Proper line spacing improves readability and makes paragraphs easier to read. It can be specified using numbers, percentages, or length units. Responsive typography often uses relative values for line height. Good line spacing enhances the overall design of a webpage.";

}

else if(message.toLowerCase().includes("letter-spacing")){

reply = "The letter-spacing property controls the space between individual characters in a text. Increasing the spacing can improve readability for headings and logos. Negative values reduce the distance between letters. Designers use letter spacing to create attractive typography. It provides greater control over text appearance.";

}

else if(message.toLowerCase().includes("word-spacing")){

reply = "The word-spacing property controls the space between words in a sentence. It improves readability by adjusting the distance between words. Positive values increase spacing, while negative values decrease it. It is commonly used in articles, blogs, and printed-style layouts. Proper word spacing creates a clean and professional appearance.";

}
else if(message.toLowerCase().includes("text-align")){

reply = "The text-align property is used to control the horizontal alignment of text inside an element. Common values include left, right, center, and justify. Center alignment is commonly used for headings, while justify aligns text evenly on both sides. Proper text alignment improves readability and page design. It is one of the most frequently used typography properties in CSS.";

}

else if(message.toLowerCase().includes("text-decoration")){

reply = "The text-decoration property is used to add or remove decorations from text. Common values include underline, overline, line-through, and none. It is often used to remove the default underline from hyperlinks. Developers also use it to highlight or strike through text. CSS3 allows customization of decoration color and style.";

}

else if(message.toLowerCase().includes("text-transform")){

reply = "The text-transform property changes the capitalization of text without modifying the original HTML content. Common values include uppercase, lowercase, capitalize, and none. It is useful for creating consistent text formatting across a website. This property improves the visual appearance of headings and buttons. It is widely used in modern UI design.";

}

else if(message.toLowerCase().includes("text-shadow")){

reply = "The text-shadow property adds shadow effects to text. Developers can control the horizontal position, vertical position, blur radius, and shadow color. Text shadows improve visual appeal and make headings stand out. They should be used carefully to avoid reducing readability. CSS3 introduced this feature for modern web design.";

}

else if(message.toLowerCase().includes("white-space")){

reply = "The white-space property controls how spaces and line breaks inside text are handled. Common values include normal, nowrap, pre, pre-wrap, and pre-line. It is useful for preserving formatting or preventing text from wrapping. Developers use it in code blocks, navigation menus, and tables. Proper use improves text presentation.";

}

else if(message.toLowerCase().includes("display property")){

reply = "The display property defines how an HTML element is displayed on the webpage. Common values include block, inline, inline-block, flex, grid, and none. It controls the layout and positioning of elements. Display is one of the most important CSS properties for webpage design. Modern layouts mainly use Flexbox and Grid.";

}

else if(message.toLowerCase().includes("display block")){

reply = "The block display value makes an element occupy the full available width of its parent container. Block elements always start on a new line. Examples include div, p, and h1 elements. Developers use block elements for page sections and layouts. Width and height properties work normally on block elements.";

}

else if(message.toLowerCase().includes("display inline")){

reply = "The inline display value allows elements to appear within the same line without starting a new line. Inline elements occupy only the space required by their content. Width and height properties usually do not apply to inline elements. Examples include span, a, and strong tags. Inline elements are commonly used inside paragraphs.";

}

else if(message.toLowerCase().includes("display inline-block")){

reply = "The inline-block display value combines features of both inline and block elements. It allows elements to stay on the same line while supporting width and height properties. Inline-block is useful for navigation menus, buttons, and image galleries. It provides greater flexibility than inline elements. Many responsive layouts use inline-block.";

}

else if(message.toLowerCase().includes("display none")){

reply = "The display none value completely removes an element from the webpage layout. The hidden element does not occupy any space on the page. It is commonly used to hide menus, popups, or dynamic content using JavaScript. Display none improves performance by preventing unnecessary rendering. Hidden elements can later be displayed using JavaScript or CSS.";

}

else if(message.toLowerCase().includes("display flex")){

reply = "The display flex value enables the Flexbox layout model. It makes arranging elements horizontally or vertically much easier. Flexbox provides properties such as justify-content, align-items, and flex-wrap for flexible layouts. It automatically adjusts items based on available space. Flexbox is widely used in modern responsive web development.";

}

else if(message.toLowerCase().includes("display grid")){

reply = "The display grid value enables the CSS Grid layout system. Grid allows developers to create two-dimensional layouts using rows and columns. It provides precise control over element placement. Grid is ideal for dashboards, galleries, and complex webpage layouts. Modern responsive websites often combine Grid with Flexbox.";

}

else if(message.toLowerCase().includes("visibility hidden")){

reply = "The visibility hidden value hides an element without removing it from the webpage layout. The element becomes invisible but still occupies its original space. This differs from display none, which removes the element completely. Visibility hidden is useful when layout spacing should remain unchanged. It is commonly used in animations and UI effects.";

}

else if(message.toLowerCase().includes("difference between display none and visibility hidden")){

reply = "Display none completely removes an element from the webpage layout, so it occupies no space. Visibility hidden only hides the element while keeping its original space reserved. Display none is useful for dynamic content and menus, whereas visibility hidden is useful when maintaining layout spacing. This difference is frequently asked in CSS interviews. Choosing the correct property depends on the design requirement.";

}

else if(message.toLowerCase().includes("overflow")){

reply = "The overflow property controls what happens when content exceeds the size of its container. Common values include visible, hidden, scroll, and auto. It prevents content from overflowing outside its boundaries. Overflow is useful for scrollable containers, tables, and responsive layouts. Proper use improves both design and user experience.";

}
else if(message.toLowerCase().includes("different overflow values") || message.toLowerCase().includes("overflow values")){

reply = "The overflow property supports four main values: visible, hidden, scroll, and auto. Visible displays overflowing content outside the container, hidden clips the extra content, scroll always shows scrollbars, and auto displays scrollbars only when necessary. Choosing the correct overflow value improves layout and user experience. It is commonly used in tables, cards, and responsive containers.";

}

else if(message.toLowerCase().includes("what is position")){

reply = "The position property determines how an HTML element is placed on a webpage. CSS provides several positioning methods such as static, relative, absolute, fixed, and sticky. Each method controls the element differently. Positioning is essential for creating layouts, menus, popups, and responsive designs. It is one of the most important CSS concepts.";

}

else if(message.toLowerCase().includes("different types of positioning") || message.toLowerCase().includes("types of positioning")){

reply = "CSS provides five positioning methods: static, relative, absolute, fixed, and sticky. Static is the default position, relative moves an element relative to itself, absolute positions an element relative to its nearest positioned ancestor, fixed stays attached to the viewport, and sticky switches between relative and fixed behavior. Each type is useful for different layout requirements.";

}

else if(message.toLowerCase().includes("static position")){

reply = "Static is the default value of the CSS position property. Elements appear in the normal document flow according to HTML structure. Top, bottom, left, and right properties do not affect static elements. Most HTML elements use static positioning by default. It is suitable for normal webpage content.";

}

else if(message.toLowerCase().includes("relative position")){

reply = "Relative positioning moves an element relative to its original position without removing it from the normal document flow. Properties such as top, bottom, left, and right adjust its position. The original space remains reserved in the layout. Relative positioning is commonly used as a reference for absolutely positioned child elements. It is useful for small layout adjustments.";

}

else if(message.toLowerCase().includes("absolute position")){

reply = "Absolute positioning removes an element from the normal document flow. The element is positioned relative to its nearest positioned ancestor, or the document if no positioned ancestor exists. Top, bottom, left, and right properties determine its location. Absolute positioning is commonly used for dropdown menus, tooltips, and popups. It provides precise control over placement.";

}

else if(message.toLowerCase().includes("fixed position")){

reply = "Fixed positioning attaches an element to the browser viewport instead of the document. The element remains visible even when the user scrolls the page. Fixed positioning is commonly used for navigation bars, chat buttons, and back-to-top buttons. It is removed from the normal document flow. This creates a consistent user interface.";

}

else if(message.toLowerCase().includes("sticky position")){

reply = "Sticky positioning combines the behavior of relative and fixed positioning. The element behaves normally until it reaches a specified scroll position, after which it becomes fixed. Sticky positioning is commonly used for navigation bars and table headers. It improves user experience by keeping important content visible. Modern browsers fully support sticky positioning.";

}

else if(message.toLowerCase().includes("z-index")){

reply = "The z-index property controls the stacking order of overlapping elements. Elements with higher z-index values appear in front of elements with lower values. It works only on positioned elements such as relative, absolute, fixed, or sticky. Z-index is commonly used for popups, modals, tooltips, and navigation menus. Proper z-index management prevents overlapping issues.";

}

else if(message.toLowerCase().includes("what is float")){

reply = "The float property positions an element to the left or right of its container while allowing surrounding text and elements to wrap around it. Common values include left, right, none, and inline-start. Float was traditionally used for webpage layouts before Flexbox and Grid became popular. Today it is mainly used for wrapping text around images. Modern layouts rarely rely on float.";

}

else if(message.toLowerCase().includes("what is clear")){

reply = "The clear property controls how elements behave next to floated elements. It prevents an element from appearing beside floated content. Common values include left, right, both, and none. The clear property is often used after floated elements to restore normal document flow. It helps prevent layout issues caused by floating elements.";

}

else if(message.toLowerCase().includes("why should float be avoided") || message.toLowerCase().includes("avoid float")){

reply = "Float was originally designed for wrapping text around images, not for creating webpage layouts. Complex float-based layouts often require additional clearfix techniques and are difficult to maintain. Modern CSS provides Flexbox and Grid, which are more powerful, responsive, and easier to use. Therefore, developers prefer Flexbox or Grid instead of float for layout design. Float is now mainly used for image alignment.";

}

else if(message.toLowerCase().includes("what is flexbox")){

reply = "Flexbox is a one-dimensional CSS layout system designed to arrange elements efficiently in rows or columns. It automatically distributes available space and aligns items with minimal code. Flexbox makes responsive layouts much easier compared to older CSS techniques. It provides properties such as justify-content, align-items, and flex-wrap. Flexbox is widely used in modern web development.";

}

else if(message.toLowerCase().includes("why is flexbox used")){

reply = "Flexbox is used to create flexible and responsive layouts with less code. It simplifies horizontal and vertical alignment of elements without using floats or positioning hacks. Flexbox automatically adjusts item sizes based on available space. It improves code readability and reduces layout complexity. Most modern websites use Flexbox for navigation bars, cards, and responsive components.";

}

else if(message.toLowerCase().includes("flex-direction")){

reply = "The flex-direction property defines the direction in which flex items are placed inside a flex container. Common values include row, row-reverse, column, and column-reverse. The default direction is row. This property helps developers arrange items horizontally or vertically depending on the layout. It is one of the core properties of Flexbox.";

}
else if(message.toLowerCase().includes("justify-content")){

reply = "The justify-content property aligns flex items along the main axis of a Flexbox container. Common values include flex-start, flex-end, center, space-between, space-around, and space-evenly. It helps distribute extra space between or around items. This property is widely used to create balanced and responsive layouts. It works only on flex or grid containers.";

}

else if(message.toLowerCase().includes("align-items")){

reply = "The align-items property aligns flex items along the cross axis of a Flexbox container. Common values include stretch, flex-start, flex-end, center, and baseline. It is mainly used for vertical alignment when the flex direction is row. This property makes it easy to center content without using complex CSS. It is one of the most frequently used Flexbox properties.";

}

else if(message.toLowerCase().includes("align-content")){

reply = "The align-content property controls the spacing between multiple rows of flex items when they wrap onto multiple lines. It works only when flex-wrap is enabled and there is extra space in the container. Common values include center, space-between, space-around, and stretch. It does not affect single-line flex containers. This property is useful for complex responsive layouts.";

}

else if(message.toLowerCase().includes("flex-wrap")){

reply = "The flex-wrap property determines whether flex items stay on a single line or wrap onto multiple lines. Common values include nowrap, wrap, and wrap-reverse. Wrapping prevents items from shrinking too much when there is limited space. It is essential for responsive web design. Most responsive Flexbox layouts use flex-wrap.";

}

else if(message.toLowerCase().includes("flex-grow")){

reply = "The flex-grow property defines how much a flex item should grow compared to other items when extra space is available. The default value is 0, which means the item will not grow. Larger values allow an item to occupy more available space. It is useful for creating flexible layouts. Flex-grow improves responsiveness without fixed widths.";

}

else if(message.toLowerCase().includes("flex-shrink")){

reply = "The flex-shrink property controls how much a flex item can shrink when there is not enough space. The default value is 1, allowing items to shrink proportionally. Setting the value to 0 prevents shrinking. This property helps maintain proper layouts on smaller screens. It works together with flex-grow and flex-basis.";

}

else if(message.toLowerCase().includes("flex-basis")){

reply = "The flex-basis property specifies the initial size of a flex item before any growing or shrinking occurs. It can be defined using pixels, percentages, or auto. Flex-basis works together with flex-grow and flex-shrink to control layout behavior. It provides more flexibility than using width alone. It is commonly used in responsive designs.";

}

else if(message.toLowerCase().includes("gap in flexbox") || message.toLowerCase().includes("gap property")){

reply = "The gap property creates space between flex or grid items without using margins. It keeps layouts cleaner and easier to maintain. Developers can also use row-gap and column-gap separately. Gap improves readability and reduces unnecessary CSS code. It is fully supported in modern browsers.";

}

else if(message.toLowerCase().includes("order property")){

reply = "The order property changes the visual order of flex items without modifying the HTML structure. Items with lower order values appear first. The default value is 0. This property is useful for responsive layouts where item positions change on different screen sizes. It only affects the visual order, not the document structure.";

}

else if(message.toLowerCase().includes("css grid")){

reply = "CSS Grid is a two-dimensional layout system that arranges elements in rows and columns. It provides precise control over complex webpage layouts. Grid simplifies responsive design compared to older CSS techniques. It is ideal for dashboards, image galleries, and page templates. CSS Grid is one of the most powerful layout systems in modern web development.";

}

else if(message.toLowerCase().includes("difference between flexbox and grid")){

reply = "Flexbox is a one-dimensional layout system that works either in rows or columns, while CSS Grid is a two-dimensional layout system that works with both rows and columns simultaneously. Flexbox is best for aligning small groups of elements, whereas Grid is ideal for complete page layouts. Both technologies support responsive design. Developers often use Flexbox and Grid together in modern websites.";

}

else if(message.toLowerCase().includes("grid-template-columns")){

reply = "The grid-template-columns property defines the number and width of columns in a CSS Grid container. Developers can use fixed values, percentages, fractions, or functions like repeat() and minmax(). This property provides precise control over column layouts. It is commonly used in responsive dashboards and galleries. Grid-template-columns is one of the core Grid properties.";

}

else if(message.toLowerCase().includes("grid-template-rows")){

reply = "The grid-template-rows property defines the height and number of rows in a CSS Grid container. It supports fixed values, percentages, fractions, and functions. This property allows developers to build structured layouts with precise row sizing. It works together with grid-template-columns to create complete grid designs. It is widely used in responsive web applications.";

}

else if(message.toLowerCase().includes("grid-gap") || message.toLowerCase().includes("grid gap")){

reply = "The grid-gap property creates space between rows and columns in a CSS Grid layout. Modern CSS also supports the gap property for both Grid and Flexbox. Using gap keeps the layout cleaner than applying margins to individual items. It improves readability and simplifies spacing. Grid gap is commonly used in cards, galleries, and dashboards.";

}

else if(message.toLowerCase().includes("grid-area")){

reply = "The grid-area property specifies where a grid item should be placed within a CSS Grid layout. It can define the row start, column start, row end, and column end positions. Developers can also assign named grid areas for easier layout management. Grid-area makes complex layouts easier to understand and maintain. It is an advanced but powerful Grid feature.";

}
else if(message.toLowerCase().includes("responsive web design")){

reply = "Responsive Web Design is a web development approach that makes websites adapt to different screen sizes and devices. It uses flexible layouts, responsive images, and CSS Media Queries. Responsive websites provide a better user experience on mobiles, tablets, and desktops. Modern websites are expected to be fully responsive. It is one of the most important concepts in frontend development.";

}

else if(message.toLowerCase().includes("media queries")){

reply = "Media Queries allow developers to apply different CSS styles based on screen size, resolution, orientation, or device type. They are the foundation of responsive web design. Media Queries help websites look good on mobiles, tablets, laptops, and desktops. They improve usability and accessibility across different devices. CSS3 introduced Media Queries as a major feature.";

}

else if(message.toLowerCase().includes("why are media queries used")){

reply = "Media Queries are used to create responsive websites that automatically adjust their layout according to the user's device. They allow developers to change font sizes, layouts, images, and navigation for different screen sizes. This improves readability and user experience. Media Queries reduce the need for separate mobile websites. They are widely used in modern web development.";

}

else if(message.toLowerCase().includes("mobile-first design")){

reply = "Mobile-first design is a development approach where the website is first designed for mobile devices and then enhanced for larger screens. This ensures good performance and usability on smartphones. CSS Media Queries are used to add styles for tablets and desktops. Mobile-first design is recommended because most users access websites using mobile devices. It is considered a best practice in responsive design.";

}

else if(message.toLowerCase().includes("desktop-first design")){

reply = "Desktop-first design starts by designing the website for large desktop screens and later adjusts it for smaller devices using Media Queries. This approach was common before mobile usage became dominant. It may require hiding or modifying content for smaller screens. Mobile-first is generally preferred today because it focuses on performance and accessibility. Both approaches use responsive CSS techniques.";

}

else if(message.toLowerCase().includes("breakpoints")){

reply = "Breakpoints are screen widths where the webpage layout changes to fit different devices. Developers use Media Queries to define these breakpoints. Common breakpoints include mobile, tablet, laptop, and desktop screen sizes. Breakpoints help create flexible and responsive designs. Choosing suitable breakpoints improves the user experience.";

}

else if(message.toLowerCase().includes("css transitions")){

reply = "CSS Transitions allow property values to change smoothly over a specified duration instead of changing instantly. They create simple animations without JavaScript. Developers can control duration, timing function, delay, and affected properties. Transitions are commonly used for hover effects, buttons, and menus. They improve the visual experience of websites.";

}

else if(message.toLowerCase().includes("css animations")){

reply = "CSS Animations allow elements to move or change appearance automatically using keyframes. Unlike transitions, animations do not require user interaction to start. Developers can control duration, delay, iteration count, and direction. Animations make websites more interactive and engaging. CSS3 introduced powerful animation capabilities.";

}

else if(message.toLowerCase().includes("@keyframes") || message.toLowerCase().includes("keyframes")){

reply = "The @keyframes rule defines the different stages of a CSS animation. Developers specify how an element should appear at different percentages of the animation. The browser smoothly transitions between these stages. Keyframes provide complete control over animations. They are used together with the animation property.";

}

else if(message.toLowerCase().includes("transform")){

reply = "The transform property changes the position, size, rotation, or shape of an HTML element without affecting the normal document layout. Common transform functions include translate(), rotate(), scale(), and skew(). Transformations are hardware accelerated in modern browsers. They improve animation performance and visual effects. Transform is widely used in modern UI design.";

}

else if(message.toLowerCase().includes("translate()")){

reply = "The translate() function moves an element horizontally, vertically, or both without changing its normal position in the document flow. Developers specify movement using pixel, percentage, or other length values. Translate is commonly used in animations and element positioning. It works together with the transform property. It provides smooth movement without affecting nearby elements.";

}

else if(message.toLowerCase().includes("rotate()")){

reply = "The rotate() function rotates an HTML element around its center point. Rotation values are usually specified in degrees such as 45deg, 90deg, or 180deg. Rotate is commonly used for icons, images, loading spinners, and animations. It is applied using the transform property. Modern browsers support smooth hardware-accelerated rotation.";

}

else if(message.toLowerCase().includes("scale()")){

reply = "The scale() function increases or decreases the size of an HTML element. A value greater than one enlarges the element, while a value less than one reduces its size. Scale is commonly used for hover effects, image zooming, and interactive UI components. It is applied using the transform property. Scaling does not affect the document layout.";

}

else if(message.toLowerCase().includes("skew()")){

reply = "The skew() function slants an HTML element along the X-axis, Y-axis, or both. Skew values are specified in degrees. It is commonly used to create creative visual effects and modern UI designs. Skew works through the transform property. It changes the element's appearance without modifying its actual content.";

}

else if(message.toLowerCase().includes("transition property")){

reply = "The transition property is a shorthand property that combines transition-property, transition-duration, transition-timing-function, and transition-delay into a single declaration. It simplifies writing CSS transition code. Developers use it to create smooth visual effects for buttons, links, cards, and menus. Proper transitions improve the overall user experience. It is one of the most commonly used CSS3 properties.";

}
else if(message.toLowerCase().includes("animation property")){

reply = "The animation property is a shorthand property used to apply CSS animations. It combines animation-name, animation-duration, animation-timing-function, animation-delay, animation-iteration-count, animation-direction, animation-fill-mode, and animation-play-state into a single declaration. This makes animation code shorter and easier to manage. CSS animations create interactive and attractive user interfaces. They are widely used in modern web applications.";

}

else if(message.toLowerCase().includes("pseudo-class")){

reply = "A pseudo-class is used to define the special state of an HTML element. It allows developers to style elements based on user interaction or position without adding extra classes. Common examples include :hover, :focus, :active, and :nth-child(). Pseudo-classes improve user experience and interactivity. They are an important feature of CSS.";

}

else if(message.toLowerCase().includes("pseudo-element")){

reply = "A pseudo-element is used to style a specific part of an HTML element instead of the entire element. It is represented using a double colon (::). Common examples include ::before, ::after, ::first-letter, and ::selection. Pseudo-elements help create decorative content without modifying HTML. They are widely used in modern CSS.";

}

else if(message.toLowerCase().includes(":hover") || message.toLowerCase().includes("hover pseudo class")){

reply = "The :hover pseudo-class applies styles when the user places the mouse pointer over an element. It is commonly used for buttons, links, cards, and navigation menus. Hover effects improve visual feedback and user interaction. CSS transitions are often combined with :hover for smooth animations. It is one of the most frequently used pseudo-classes.";

}

else if(message.toLowerCase().includes(":focus") || message.toLowerCase().includes("focus pseudo class")){

reply = "The :focus pseudo-class applies styles when an element receives keyboard or mouse focus. It is commonly used for input fields, buttons, and links. Focus styling improves accessibility for keyboard users. Developers often customize focus outlines for better visibility. Proper focus management enhances user experience.";

}

else if(message.toLowerCase().includes(":active") || message.toLowerCase().includes("active pseudo class")){

reply = "The :active pseudo-class styles an element while it is being clicked or activated by the user. It is commonly used for buttons and hyperlinks. Active styles provide immediate visual feedback during user interaction. This improves the responsiveness of the user interface. The :active state lasts only while the click is in progress.";

}

else if(message.toLowerCase().includes(":visited") || message.toLowerCase().includes("visited pseudo class")){

reply = "The :visited pseudo-class styles hyperlinks that the user has already visited. It helps users identify previously opened links. Browsers restrict some styling properties for security and privacy reasons. Developers usually change only the text color of visited links. This improves website navigation.";

}

else if(message.toLowerCase().includes(":first-child") || message.toLowerCase().includes("first-child")){

reply = "The :first-child pseudo-class selects the first child element inside its parent. It allows developers to apply special styles without adding extra classes. It is commonly used for menus, tables, and lists. This selector simplifies CSS and reduces unnecessary HTML code. It is fully supported by modern browsers.";

}

else if(message.toLowerCase().includes(":last-child") || message.toLowerCase().includes("last-child")){

reply = "The :last-child pseudo-class selects the last child element inside its parent. It is useful for removing borders, margins, or padding from the last item in a list. This avoids adding unnecessary classes in HTML. It makes CSS cleaner and easier to maintain. Modern browsers fully support this selector.";

}

else if(message.toLowerCase().includes(":nth-child") || message.toLowerCase().includes("nth-child")){

reply = "The :nth-child() pseudo-class selects elements based on their position inside the parent element. It accepts numbers, keywords, or formulas such as even, odd, or 2n. Developers commonly use it for zebra-striped tables and alternating row colors. It eliminates the need for additional classes. It is one of the most powerful CSS selectors.";

}

else if(message.toLowerCase().includes("::before") || message.toLowerCase().includes("before pseudo element")){

reply = "The ::before pseudo-element inserts content before the actual content of an HTML element. It is usually combined with the content property. Developers use it for icons, decorative elements, and custom bullets. It reduces the need for extra HTML elements. ::before is widely used in modern UI design.";

}

else if(message.toLowerCase().includes("::after") || message.toLowerCase().includes("after pseudo element")){

reply = "The ::after pseudo-element inserts content after the actual content of an HTML element. It is commonly used for decorative effects, clearfix techniques, and custom icons. The content property is required for it to display. It helps keep HTML clean while adding visual elements. ::after is frequently used in professional CSS projects.";

}

else if(message.toLowerCase().includes("::selection") || message.toLowerCase().includes("selection pseudo element")){

reply = "The ::selection pseudo-element styles the portion of text selected by the user. Developers can customize the background color and text color of selected content. It improves the visual appearance of text selection. This feature provides a better user experience. Modern browsers support the ::selection pseudo-element.";

}

else if(message.toLowerCase().includes("::placeholder") || message.toLowerCase().includes("placeholder pseudo element")){

reply = "The ::placeholder pseudo-element styles the placeholder text displayed inside input and textarea elements. Developers can change its color, font, size, and opacity. It improves the appearance of forms and user input fields. Placeholder styling enhances the overall user interface. It is widely supported in modern browsers.";

}

else if(message.toLowerCase().includes("css specificity")){

reply = "CSS Specificity is the set of rules used by browsers to decide which CSS style should be applied when multiple rules target the same element. Inline styles have the highest specificity, followed by IDs, classes, attributes, pseudo-classes, and element selectors. Understanding specificity helps avoid style conflicts. It is one of the most important CSS interview topics. Proper specificity results in cleaner and more maintainable stylesheets.";

}
else if(message.toLowerCase().includes("css specificity calculation")){

reply = "CSS Specificity Calculation determines which CSS rule has the highest priority when multiple rules target the same element. Inline styles have the highest priority, followed by ID selectors, class selectors, and element selectors. Browsers calculate specificity using a scoring system. Understanding specificity helps avoid unexpected styling conflicts. It is an important concept in CSS interviews.";

}

else if(message.toLowerCase().includes("important in css") || message.toLowerCase().includes("!important")){

reply = "The !important rule gives a CSS property the highest priority over normal CSS rules. It overrides most other styles except another !important rule with higher specificity. Developers should use it only when absolutely necessary because excessive use makes CSS difficult to maintain. Good CSS design usually avoids relying on !important. It should be used carefully.";

}

else if(message.toLowerCase().includes("css inheritance")){

reply = "CSS Inheritance is the process by which child elements automatically receive certain styles from their parent elements. Properties like color and font-family are inherited by default. Properties such as margin, padding, and border are not inherited. Inheritance reduces code duplication and keeps stylesheets cleaner. It simplifies web development.";

}

else if(message.toLowerCase().includes("inherited and non inherited properties")){

reply = "Inherited properties automatically pass from parent elements to child elements, while non-inherited properties do not. Examples of inherited properties include color, font-size, and font-family. Margin, padding, border, width, and height are examples of non-inherited properties. Understanding this behavior helps developers write efficient CSS. It also reduces unnecessary styling.";

}

else if(message.toLowerCase().includes("css cascade")){

reply = "The CSS Cascade is the process browsers use to decide which style should be applied when multiple CSS rules affect the same element. It considers origin, importance, specificity, and source order. The cascade ensures predictable styling behavior. Understanding the cascade is essential for debugging CSS. It is a core concept of Cascading Style Sheets.";

}

else if(message.toLowerCase().includes("css variables") || message.toLowerCase().includes("custom properties")){

reply = "CSS Variables, also called Custom Properties, allow developers to store reusable values such as colors, fonts, or spacing. Variables are defined using two hyphens and accessed with the var() function. They improve code reusability and simplify theme management. CSS Variables make large projects easier to maintain. They are supported by modern browsers.";

}

else if(message.toLowerCase().includes("root pseudo class") || message.toLowerCase().includes(":root")){

reply = "The :root pseudo-class selects the root element of the document, which is usually the html element. It is commonly used to define global CSS Variables that can be accessed throughout the stylesheet. Using :root improves consistency and maintainability. It is especially useful for creating themes and reusable design systems. Modern CSS projects frequently use :root.";

}

else if(message.toLowerCase().includes("calc function") || message.toLowerCase().includes("calc()")){

reply = "The calc() function performs mathematical calculations directly in CSS. Developers can combine different units such as pixels, percentages, viewport units, and rem values. It helps create flexible and responsive layouts. Calc() reduces the need for JavaScript in many layout calculations. It is widely used in modern web development.";

}

else if(message.toLowerCase().includes("clamp function") || message.toLowerCase().includes("clamp()")){

reply = "The clamp() function sets a responsive value within a minimum and maximum limit. It accepts three values: minimum, preferred, and maximum. Clamp() is commonly used for responsive font sizes and spacing. It automatically adjusts according to the screen size while staying within defined limits. This simplifies responsive design.";

}

else if(message.toLowerCase().includes("min function") || message.toLowerCase().includes("min()")){

reply = "The min() function returns the smallest value from multiple CSS values. It is useful for creating responsive layouts that should not exceed a certain size. Developers commonly combine percentages, pixels, and viewport units. The browser automatically selects the smallest value. This improves flexibility in responsive design.";

}

else if(message.toLowerCase().includes("max function") || message.toLowerCase().includes("max()")){

reply = "The max() function returns the largest value from multiple CSS values. It helps ensure that elements maintain a minimum usable size while remaining responsive. Developers often use it for font sizes, spacing, and layouts. The browser automatically selects the largest value. Max() is widely supported in modern browsers.";

}

else if(message.toLowerCase().includes("object-fit")){

reply = "The object-fit property controls how images or videos are resized inside their container. Common values include fill, contain, cover, none, and scale-down. It helps maintain the aspect ratio while fitting media into different layouts. Object-fit is frequently used in responsive image galleries and cards. It improves the appearance of media elements.";

}

else if(message.toLowerCase().includes("object-position")){

reply = "The object-position property controls the alignment of an image or video inside its container. Developers can position media using keywords or length values. It works together with the object-fit property. Object-position is useful when important parts of an image need to remain visible. It provides better control over responsive media.";

}

else if(message.toLowerCase().includes("filter property") || message.toLowerCase().includes("css filter")){

reply = "The filter property applies visual effects to images and HTML elements. Common filter functions include blur(), brightness(), contrast(), grayscale(), sepia(), and drop-shadow(). Filters improve the appearance of images without editing them. They are commonly used in hover effects and modern UI designs. CSS filters are hardware accelerated in most browsers.";

}

else if(message.toLowerCase().includes("backdrop-filter")){

reply = "The backdrop-filter property applies visual effects to the background behind an element instead of the element itself. It is commonly used to create glassmorphism effects with blur and transparency. This property produces modern and attractive user interfaces. Browser support is good in modern browsers but may vary in older versions. Backdrop-filter is widely used in premium website designs.";

}
else if(message.toLowerCase().includes("css functions")){

reply = "CSS functions are built-in functions that help perform calculations, apply colors, transform elements, and create visual effects. Common CSS functions include calc(), var(), rgb(), rgba(), hsl(), translate(), rotate(), linear-gradient(), and clamp(). They make CSS more flexible and reduce the need for JavaScript. CSS functions improve code readability and responsiveness. They are widely used in modern web development.";

}

else if(message.toLowerCase().includes("linear-gradient")){

reply = "The linear-gradient() function creates a gradual transition between two or more colors in a straight line. Developers can define the direction and multiple color stops. It is commonly used for buttons, backgrounds, cards, and banners. Linear gradients eliminate the need for background images in many designs. They are fully supported by modern browsers.";

}

else if(message.toLowerCase().includes("radial-gradient")){

reply = "The radial-gradient() function creates a gradual color transition that starts from a central point and spreads outward in a circular or elliptical shape. It is commonly used for backgrounds, buttons, and decorative effects. Developers can control the shape, size, and color stops. Radial gradients create attractive UI designs. They are widely used in CSS3.";

}

else if(message.toLowerCase().includes("conic-gradient")){

reply = "The conic-gradient() function creates a color transition around a center point in a circular direction. It is useful for pie charts, loading indicators, color wheels, and modern UI effects. Developers can define multiple color stops and rotation angles. Conic gradients produce visually appealing designs without images. They are supported by modern browsers.";

}

else if(message.toLowerCase().includes("multiple backgrounds")){

reply = "CSS allows multiple background images to be applied to a single HTML element by separating them with commas. Each background can have its own size, position, and repeat properties. This reduces the need for additional HTML elements. Multiple backgrounds improve design flexibility. They are commonly used in professional web projects.";

}

else if(message.toLowerCase().includes("background-size")){

reply = "The background-size property controls the size of a background image. Common values include auto, cover, contain, percentages, and fixed dimensions. Cover fills the container while maintaining the aspect ratio, whereas contain ensures the entire image remains visible. Proper background sizing improves responsive design. It is widely used in hero sections and banners.";

}

else if(message.toLowerCase().includes("background-position")){

reply = "The background-position property specifies where a background image appears inside its container. Developers can use keywords like center, top, bottom, left, and right or percentage values. Correct positioning ensures important parts of the image remain visible. It works together with background-size. This property is commonly used in responsive websites.";

}

else if(message.toLowerCase().includes("background-repeat")){

reply = "The background-repeat property controls whether a background image repeats. Common values include repeat, no-repeat, repeat-x, and repeat-y. Developers often use no-repeat for banners and hero images. Proper repeat settings improve webpage appearance and performance. This property is supported by all modern browsers.";

}

else if(message.toLowerCase().includes("background-attachment")){

reply = "The background-attachment property determines whether a background image scrolls with the webpage or remains fixed. Common values include scroll, fixed, and local. A fixed background creates a parallax-like visual effect. This property is frequently used in landing pages and modern website designs. It enhances the visual experience.";

}

else if(message.toLowerCase().includes("box-shadow")){

reply = "The box-shadow property adds shadow effects around HTML elements. Developers can control horizontal offset, vertical offset, blur radius, spread radius, and shadow color. Box shadows make cards, buttons, and containers appear more realistic. They improve depth and visual hierarchy. Box-shadow is one of the most commonly used CSS properties.";

}

else if(message.toLowerCase().includes("border-radius")){

reply = "The border-radius property rounds the corners of HTML elements. Developers can create slightly rounded corners or perfect circles by adjusting the radius value. Rounded corners improve the appearance of buttons, cards, images, and containers. Border-radius is widely used in modern UI design. It is simple yet highly effective.";

}

else if(message.toLowerCase().includes("cursor property") || message.toLowerCase().includes("css cursor")){

reply = "The cursor property changes the appearance of the mouse pointer when it moves over an element. Common cursor values include pointer, text, move, wait, not-allowed, and crosshair. Cursor styles improve user interaction by indicating the purpose of an element. It is commonly used for buttons and links. Proper cursor usage enhances user experience.";

}

else if(message.toLowerCase().includes("resize property")){

reply = "The resize property allows users to manually resize certain HTML elements such as textareas. Common values include none, both, horizontal, and vertical. Developers often use resize to improve user flexibility in forms. It works together with the overflow property. Resize is supported by modern browsers.";

}

else if(message.toLowerCase().includes("user-select")){

reply = "The user-select property controls whether users can select text on a webpage. Common values include auto, none, text, and all. Developers use user-select:none to prevent accidental text selection on buttons and interactive elements. This property improves the user experience in certain situations. It should be used carefully to maintain accessibility.";

}

else if(message.toLowerCase().includes("pointer-events")){

reply = "The pointer-events property controls whether an element responds to mouse or touch interactions. Setting pointer-events to none makes the element ignore clicks and hover events. It is useful for overlays, disabled elements, and custom UI effects. Developers use this property to control user interaction without removing the element. It is fully supported in modern browsers.";

}
else if(message.toLowerCase().includes("appearance property")){

reply = "The appearance property controls the default styling provided by the browser for form elements such as buttons, input fields, and select boxes. Developers often set appearance to none to create fully customized UI components. This property helps achieve consistent designs across browsers. It is commonly used in modern frontend development. Browser support is good for most modern browsers.";

}

else if(message.toLowerCase().includes("accent-color")){

reply = "The accent-color property changes the default color of form controls such as checkboxes, radio buttons, progress bars, and range sliders. It allows developers to match form controls with the website theme. This property reduces the need for complex custom styling. It is simple to use and improves consistency. Modern browsers support accent-color.";

}

else if(message.toLowerCase().includes("scroll-behavior")){

reply = "The scroll-behavior property controls whether scrolling happens instantly or smoothly. Common values are auto and smooth. Smooth scrolling provides a better user experience when navigating to different sections of a webpage. It is often used with anchor links and navigation menus. Modern browsers support this feature.";

}

else if(message.toLowerCase().includes("scroll snap") || message.toLowerCase().includes("scroll-snap")){

reply = "CSS Scroll Snap allows elements to snap into position while scrolling. It creates a smooth and controlled scrolling experience. This feature is commonly used for image sliders, product galleries, and full-screen sections. Scroll Snap improves usability on touch devices. It is widely supported in modern browsers.";

}

else if(message.toLowerCase().includes("clip-path")){

reply = "The clip-path property clips an element into custom shapes such as circles, polygons, or ellipses. It is widely used for creative UI designs and animations. Developers can create complex visual effects without image editing software. Clip-path improves design flexibility. It is a popular CSS3 feature.";

}

else if(message.toLowerCase().includes("mask property") || message.toLowerCase().includes("css mask")){

reply = "The CSS mask property hides or reveals parts of an element using another image or gradient. It is similar to clipping but provides more advanced transparency effects. Designers use masking for creative UI designs and image effects. It allows smooth blending and unique shapes. CSS masking is supported in most modern browsers.";

}

else if(message.toLowerCase().includes("mix-blend-mode")){

reply = "The mix-blend-mode property controls how an element blends with the content behind it. Different blend modes such as multiply, screen, overlay, and darken create unique visual effects. It is commonly used in creative websites and image editing interfaces. Blend modes improve modern UI design. They are hardware accelerated in modern browsers.";

}

else if(message.toLowerCase().includes("aspect-ratio")){

reply = "The aspect-ratio property maintains the proportional width and height of an element. It is especially useful for responsive images, videos, and cards. Developers no longer need complex padding tricks to preserve aspect ratios. This property simplifies responsive layouts. It is fully supported in modern browsers.";

}

else if(message.toLowerCase().includes("writing-mode")){

reply = "The writing-mode property changes the direction in which text is displayed. It supports horizontal and vertical text layouts. This property is useful for multilingual websites and languages that use vertical writing. Writing-mode provides better internationalization support. It is commonly used in specialized layouts.";

}

else if(message.toLowerCase().includes("css columns") || message.toLowerCase().includes("multi column layout")){

reply = "CSS Multi-Column Layout divides content into multiple columns similar to newspapers or magazines. Developers can control the number of columns, column width, and spacing. This feature improves readability for large amounts of text. It is commonly used in blogs and article websites. CSS columns simplify complex text layouts.";

}

else if(message.toLowerCase().includes("css nesting")){

reply = "CSS Nesting allows developers to write nested CSS rules similar to preprocessors like Sass. It makes stylesheets more organized and easier to read. Nesting reduces repetitive selectors and improves maintainability. Modern browsers are gradually adding support for native CSS Nesting. It is a useful feature for large projects.";

}

else if(message.toLowerCase().includes("container queries")){

reply = "Container Queries allow CSS styles to change based on the size of a parent container instead of the viewport. This provides more flexible and reusable responsive components. Developers can build layouts that adapt independently within different sections of a page. Container Queries represent a major advancement in responsive design. Modern browsers support this feature.";

}

else if(message.toLowerCase().includes("@supports") || message.toLowerCase().includes("supports rule")){

reply = "The @supports rule checks whether the browser supports a particular CSS feature before applying styles. This allows developers to provide fallbacks for older browsers. It improves compatibility and progressive enhancement. @supports is commonly used with new CSS properties. It helps create reliable cross-browser websites.";

}

else if(message.toLowerCase().includes("css best practices")){

reply = "CSS best practices include using meaningful class names, keeping styles modular, avoiding unnecessary !important rules, using external stylesheets, writing responsive layouts, and organizing code properly. Developers should also optimize CSS for performance and readability. Clean CSS is easier to maintain and debug. Following best practices improves project quality and team collaboration.";

}

else if(message.toLowerCase().includes("css interview tips")){

reply = "For CSS interviews, focus on the Box Model, Selectors, Specificity, Flexbox, Grid, Positioning, Media Queries, Responsive Design, Animations, and CSS Variables. Practice creating layouts without frameworks and understand how modern CSS works. Be ready to explain concepts with real-world examples. Hands-on coding practice is equally important. Strong CSS fundamentals help in frontend and full-stack interviews.";

}
else if(message.toLowerCase().includes("what is javascript")){

reply = "JavaScript is a high-level, lightweight, and interpreted programming language used to make web pages interactive. It allows developers to create dynamic content, validate forms, handle events, and update webpage content without reloading the page. JavaScript works on both the client side and the server side using Node.js. It is one of the three core technologies of web development along with HTML and CSS. Modern frameworks like React, Angular, and Vue are built using JavaScript.";

}

else if(message.toLowerCase().includes("who developed javascript")){

reply = "JavaScript was developed by Brendan Eich in 1995 while working at Netscape Communications. He created the first version of JavaScript in just 10 days. Initially it was called Mocha, then LiveScript, and later renamed JavaScript. Today JavaScript is maintained under the ECMAScript standard by ECMA International. It is one of the most widely used programming languages in the world.";

}

else if(message.toLowerCase().includes("why is javascript used")){

reply = "JavaScript is used to make websites interactive and dynamic. It allows developers to create animations, form validation, image sliders, popups, API calls, and real-time updates. JavaScript also enables communication with servers without reloading the webpage. It is used in frontend, backend, mobile application development, and desktop applications. Almost every modern website uses JavaScript.";

}

else if(message.toLowerCase().includes("features of javascript")){

reply = "JavaScript is lightweight, interpreted, object-oriented, and event-driven. It supports asynchronous programming using callbacks, promises, and async/await. JavaScript is platform independent and runs on all modern web browsers. It has dynamic typing and supports functional programming concepts. Its flexibility makes it one of the most powerful programming languages.";

}

else if(message.toLowerCase().includes("is javascript case sensitive")){

reply = "Yes, JavaScript is a case-sensitive programming language. Variables, function names, and keywords must use the correct combination of uppercase and lowercase letters. For example, myVariable and myvariable are treated as two different variables. Developers should follow consistent naming conventions to avoid errors. Understanding case sensitivity is essential while writing JavaScript programs.";

}

else if(message.toLowerCase().includes("what is ecmascript")){

reply = "ECMAScript is the official standard on which JavaScript is based. It defines the syntax, features, and behavior of the JavaScript language. ECMA International maintains and updates the ECMAScript specification every year. Modern features such as let, const, arrow functions, classes, and async/await were introduced through newer ECMAScript versions. Browsers implement these standards to support JavaScript.";

}

else if(message.toLowerCase().includes("difference between javascript and ecmascript")){

reply = "JavaScript is the programming language used by developers to build interactive applications, whereas ECMAScript is the official standard that defines how JavaScript should work. ECMAScript specifies language rules and new features, while JavaScript is the practical implementation of those standards in browsers and runtime environments. Every new ECMAScript version introduces improvements to JavaScript. In simple terms, ECMAScript is the specification and JavaScript is the implementation.";

}

else if(message.toLowerCase().includes("difference between java and javascript")){

reply = "Java and JavaScript are completely different programming languages despite having similar names. Java is a compiled, object-oriented language mainly used for enterprise, desktop, Android, and backend development. JavaScript is an interpreted scripting language primarily used for web development and browser-based applications. Java requires the Java Virtual Machine (JVM), whereas JavaScript runs directly inside web browsers and also on Node.js. Both languages have different syntax, architecture, and use cases.";

}

else if(message.toLowerCase().includes("how to add javascript to html")){

reply = "JavaScript can be added to an HTML document using the script tag. It can be written directly inside the HTML file or linked from an external JavaScript file. Developers usually place the script tag before the closing body tag for better page loading performance. JavaScript can also be loaded in the head section using the defer or async attributes. External JavaScript files are recommended for large projects.";

}

else if(message.toLowerCase().includes("different ways to include javascript")){

reply = "JavaScript can be included in three ways: Inline JavaScript, Internal JavaScript, and External JavaScript. Inline JavaScript is written directly inside HTML elements, Internal JavaScript is written inside the script tag, and External JavaScript is stored in a separate .js file. External JavaScript is the preferred approach because it improves code organization and maintainability. Most professional projects use external JavaScript files.";

}

else if(message.toLowerCase().includes("external javascript file")){

reply = "An external JavaScript file is a separate file with the .js extension that contains JavaScript code. It is connected to an HTML page using the script tag with the src attribute. External files improve code reusability and keep HTML clean. Browsers can cache external JavaScript files, improving website performance. This is the recommended approach for professional web development.";

}

else if(message.toLowerCase().includes("script tag")){

reply = "The script tag is used to include JavaScript code inside an HTML document. It can contain JavaScript code directly or link to an external JavaScript file using the src attribute. The script tag is usually placed before the closing body tag for faster page loading. Developers can also use async and defer attributes to control script loading. It is an essential HTML element for JavaScript integration.";

}

else if(message.toLowerCase().includes("what is variable")){

reply = "A variable is a named storage location used to store data in a JavaScript program. Variables can store numbers, strings, objects, arrays, booleans, and other data types. JavaScript provides var, let, and const keywords to declare variables. Meaningful variable names improve code readability and maintainability. Variables are one of the basic building blocks of programming.";

}

else if(message.toLowerCase().includes("difference between var let and const")){

reply = "Var, let, and const are used to declare variables in JavaScript. Var has function scope and allows redeclaration, while let has block scope and allows value updates but not redeclaration. Const also has block scope but its value cannot be reassigned after initialization. Modern JavaScript recommends using let and const instead of var. Using the correct keyword improves code safety and readability.";

}

else if(message.toLowerCase().includes("rules for naming variables")){

reply = "Variable names must start with a letter, underscore (_), or dollar sign ($). They cannot start with a number or contain spaces and special characters except underscore and dollar sign. JavaScript variable names are case-sensitive, so userName and username are different variables. Reserved keywords such as if, for, and return cannot be used as variable names. Developers should use meaningful and descriptive names for better readability.";

}

else if(message.toLowerCase().includes("what are data types in javascript") || message.toLowerCase().includes("data types in javascript")){

reply = "Data types define the kind of value that a variable can store in JavaScript. JavaScript supports primitive and non-primitive data types. Primitive types include Number, String, Boolean, Undefined, Null, BigInt, and Symbol. Non-primitive types include Objects, Arrays, and Functions. Understanding data types is essential for writing efficient and error-free JavaScript programs.";

}

else if(message.toLowerCase().includes("primitive data types")){

reply = "Primitive data types are the basic built-in data types in JavaScript. They include Number, String, Boolean, Undefined, Null, Symbol, and BigInt. Primitive values are immutable, meaning their values cannot be changed after creation. They are stored directly in memory and are faster to access. Primitive data types are widely used in everyday JavaScript programming.";

}

else if(message.toLowerCase().includes("non primitive data types")){

reply = "Non-primitive data types are reference data types that can store collections of values or complex entities. Common non-primitive types include Objects, Arrays, and Functions. Unlike primitive values, they are stored by reference in memory. They are mutable, meaning their contents can be modified. Most real-world JavaScript applications rely heavily on objects and arrays.";

}

else if(message.toLowerCase().includes("typeof operator")){

reply = "The typeof operator is used to determine the data type of a variable or value. It returns values such as string, number, boolean, undefined, object, function, or symbol. Developers use typeof while debugging and validating data. One well-known JavaScript behavior is that typeof null returns object due to a historical language bug. The typeof operator is simple but very useful.";

}

else if(message.toLowerCase().includes("difference between null and undefined")){

reply = "Undefined means a variable has been declared but has not been assigned any value. Null is an intentional assignment that represents the absence of a value. Undefined is assigned automatically by JavaScript, whereas null is assigned manually by the developer. Both represent empty values but have different meanings. Understanding this difference is a common JavaScript interview question.";

}

else if(message.toLowerCase().includes("difference between ==") || message.toLowerCase().includes("difference between == and ===")){

reply = "The double equals operator (==) compares only values after performing automatic type conversion if necessary. The triple equals operator (===) compares both value and data type without type conversion. Therefore, === is considered safer and more predictable. Modern JavaScript developers prefer using === to avoid unexpected results. This is one of the most frequently asked interview questions.";

}

else if(message.toLowerCase().includes("difference between undefined and not defined")){

reply = "Undefined means a variable has been declared but no value has been assigned. Not defined means the variable has never been declared in the program. Accessing an undefined variable returns undefined, while accessing a not defined variable throws a ReferenceError. Understanding this distinction helps in debugging JavaScript applications. It is a common interview topic.";

}

else if(message.toLowerCase().includes("what is nan")){

reply = "NaN stands for Not a Number. It represents an invalid numeric result produced during mathematical operations. For example, converting an invalid string to a number may return NaN. Although its name means Not a Number, its data type is actually number. Developers should always check for NaN before performing calculations.";

}

else if(message.toLowerCase().includes("how to check nan")){

reply = "NaN can be checked using the Number.isNaN() method or the global isNaN() function. Number.isNaN() is more reliable because it checks only actual NaN values. The global isNaN() first converts the value before checking, which may produce unexpected results. Modern JavaScript recommends using Number.isNaN(). It provides more accurate validation.";

}

else if(message.toLowerCase().includes("what is infinity")){

reply = "Infinity is a special numeric value in JavaScript representing a value larger than any finite number. It usually occurs when a number is divided by zero or exceeds the maximum numeric limit. JavaScript also provides negative Infinity for extremely small values. Infinity belongs to the Number data type. Developers may encounter it during mathematical calculations.";

}

else if(message.toLowerCase().includes("what are operators in javascript")){

reply = "Operators are symbols that perform operations on variables and values in JavaScript. They are used for calculations, comparisons, assignments, logical decisions, and other programming tasks. JavaScript provides several categories of operators including arithmetic, assignment, comparison, logical, bitwise, and ternary operators. Operators simplify coding and improve program efficiency. They are fundamental to every JavaScript application.";

}

else if(message.toLowerCase().includes("types of operators in javascript")){

reply = "JavaScript provides several types of operators such as arithmetic operators, assignment operators, comparison operators, logical operators, bitwise operators, string operators, ternary operators, and type operators. Each category serves a different purpose. Operators make programming easier by performing common tasks efficiently. Understanding operators is essential for writing JavaScript programs. They are frequently asked in interviews.";

}

else if(message.toLowerCase().includes("arithmetic operators")){

reply = "Arithmetic operators perform mathematical calculations in JavaScript. Common arithmetic operators include addition (+), subtraction (-), multiplication (*), division (/), modulus (%), exponentiation (**), increment (++), and decrement (--). These operators are used extensively in programming logic. They work mainly with numeric values. Arithmetic operators are among the most commonly used operators.";

}

else if(message.toLowerCase().includes("assignment operators")){

reply = "Assignment operators assign values to variables. The basic assignment operator is =, while compound operators include +=, -=, *=, /=, %=, and **=. These operators reduce the amount of code required for calculations and assignments. Assignment operators improve code readability and efficiency. They are widely used in JavaScript programs.";

}

else if(message.toLowerCase().includes("comparison operators")){

reply = "Comparison operators compare two values and return either true or false. Common comparison operators include ==, ===, !=, !==, >, <, >=, and <=. They are mainly used in conditional statements and loops. Comparison operators help programs make logical decisions. They are an important part of JavaScript programming.";

}
else if(message.toLowerCase().includes("logical operators")){

reply = "Logical operators are used to combine or evaluate multiple conditions in JavaScript. The three logical operators are AND (&&), OR (||), and NOT (!). They return either true or false depending on the condition. Logical operators are commonly used in if statements, loops, and decision-making. They are essential for controlling program flow.";

}

else if(message.toLowerCase().includes("bitwise operators")){

reply = "Bitwise operators perform operations directly on the binary representation of numbers. Common bitwise operators include AND (&), OR (|), XOR (^), NOT (~), left shift (<<), right shift (>>), and unsigned right shift (>>>). They are mainly used in low-level programming and performance optimization. Bitwise operations are faster for certain calculations. They are less commonly used in everyday web development.";

}

else if(message.toLowerCase().includes("ternary operator")){

reply = "The ternary operator is a shorthand way of writing simple if...else statements. Its syntax is condition ? trueValue : falseValue. It evaluates a condition and returns one of two values based on the result. The ternary operator makes code shorter and more readable for simple decisions. It should not be used for complex logic.";

}

else if(message.toLowerCase().includes("operator precedence")){

reply = "Operator precedence determines the order in which JavaScript evaluates operators in an expression. Operators with higher precedence are evaluated before operators with lower precedence. Parentheses can be used to change the default order of evaluation. Understanding precedence helps avoid unexpected results in calculations. It is an important concept for writing correct expressions.";

}

else if(message.toLowerCase().includes("what is an expression")){

reply = "An expression is a combination of values, variables, operators, and functions that produces a single result. Expressions can perform calculations, comparisons, or assignments. For example, 10 + 20 and age >= 18 are expressions. Every expression returns a value after evaluation. Expressions are fundamental building blocks of JavaScript programs.";

}

else if(message.toLowerCase().includes("what is a statement")){

reply = "A statement is a complete instruction that tells JavaScript to perform a specific action. Examples include variable declarations, loops, conditional statements, and function calls. Statements may contain one or more expressions. Unlike expressions, statements do not always return a value. JavaScript programs are made up of multiple statements.";

}

else if(message.toLowerCase().includes("conditional statements")){

reply = "Conditional statements allow a program to execute different blocks of code based on specific conditions. JavaScript provides if, if...else, else if, and switch statements for decision making. These statements evaluate conditions that return true or false. Conditional statements make programs dynamic and interactive. They are widely used in real-world applications.";

}

else if(message.toLowerCase().includes("what is if statement")){

reply = "The if statement executes a block of code only when a specified condition is true. If the condition evaluates to false, the code inside the if block is skipped. It is the simplest conditional statement in JavaScript. Developers use it to make decisions within programs. The if statement is commonly combined with comparison and logical operators.";

}

else if(message.toLowerCase().includes("what is if else statement")){

reply = "The if...else statement executes one block of code if the condition is true and another block if the condition is false. It provides two possible execution paths. This makes programs capable of handling different situations. The if...else statement is widely used for validation, authentication, and decision making. It improves program flexibility.";

}

else if(message.toLowerCase().includes("else if ladder")){

reply = "The else if ladder is used when multiple conditions need to be checked one after another. JavaScript evaluates each condition in order until one becomes true. Once a true condition is found, the remaining conditions are skipped. This structure is useful when handling multiple choices. It keeps decision-making organized and efficient.";

}

else if(message.toLowerCase().includes("switch statement")){

reply = "The switch statement selects one block of code from multiple possible cases based on a given expression. It is often used instead of long else if ladders when checking the same variable against multiple values. The break statement prevents execution from continuing into the next case. A default case can be used when no match is found. Switch statements improve code readability.";

}

else if(message.toLowerCase().includes("difference between if else and switch")){

reply = "The if...else statement is best for evaluating complex conditions involving ranges, comparisons, and logical operators. The switch statement is ideal for comparing one variable against multiple fixed values. Switch statements are usually cleaner and easier to read when handling many specific cases. If...else provides greater flexibility for complex logic. Both are important decision-making structures.";

}

else if(message.toLowerCase().includes("what are loops in javascript")){

reply = "Loops are used to execute a block of code repeatedly until a specified condition becomes false. JavaScript provides for, while, do...while, for...in, and for...of loops. Loops reduce code repetition and improve efficiency. They are commonly used for processing arrays, objects, and repetitive tasks. Loops are one of the most important programming concepts.";

}

else if(message.toLowerCase().includes("what is for loop")){

reply = "The for loop repeatedly executes a block of code for a specified number of iterations. It consists of initialization, condition, and increment or decrement expressions. The loop continues until the condition becomes false. The for loop is commonly used when the number of iterations is known. It is the most frequently used loop in JavaScript.";

}

else if(message.toLowerCase().includes("what is while loop")){

reply = "The while loop repeatedly executes a block of code as long as a specified condition remains true. The condition is checked before each iteration. If the condition is false initially, the loop will not execute even once. While loops are useful when the number of iterations is unknown. They are commonly used for user input and data processing.";

}
else if(message.toLowerCase().includes("what is do while loop")){

reply = "The do...while loop executes a block of code first and then checks the condition. This means the loop always runs at least one time, even if the condition is false initially. It is useful when the code must execute before validation. The condition is checked after each iteration. The do...while loop is less commonly used than the for and while loops.";

}

else if(message.toLowerCase().includes("difference between while and do while")){

reply = "The while loop checks the condition before executing the loop body, whereas the do...while loop checks the condition after execution. Therefore, a while loop may execute zero times if the condition is false, but a do...while loop always executes at least once. Both loops are used for repeated execution based on conditions. The choice depends on the program's requirements.";

}

else if(message.toLowerCase().includes("break statement")){

reply = "The break statement is used to immediately terminate a loop or switch statement. Once break is executed, the control moves to the next statement after the loop or switch. It helps avoid unnecessary iterations and improves program efficiency. Break is commonly used when a required value has already been found. It is supported in all JavaScript loops.";

}

else if(message.toLowerCase().includes("continue statement")){

reply = "The continue statement skips the current iteration of a loop and moves directly to the next iteration. It does not terminate the loop like the break statement. Continue is useful when certain conditions should be ignored while processing the remaining iterations. It improves code readability by avoiding unnecessary nested conditions. It works with for, while, and do...while loops.";

}

else if(message.toLowerCase().includes("nested loop")){

reply = "A nested loop is a loop placed inside another loop. The inner loop executes completely for every iteration of the outer loop. Nested loops are commonly used for working with matrices, patterns, tables, and multidimensional arrays. Although powerful, excessive nesting may reduce performance. Developers should use nested loops only when necessary.";

}

else if(message.toLowerCase().includes("what is a function")){

reply = "A function is a reusable block of code designed to perform a specific task. Functions help reduce code duplication and improve program organization. They can accept input values called parameters and return results using the return statement. JavaScript provides several ways to create functions. Functions are one of the most important concepts in programming.";

}

else if(message.toLowerCase().includes("how to declare a function")){

reply = "A function is declared using the function keyword followed by the function name, parentheses, and a block of code. Functions can be called multiple times whenever required. Declaring functions improves code reusability and readability. JavaScript also supports function expressions and arrow functions. Function declarations are hoisted during execution.";

}

else if(message.toLowerCase().includes("function parameters")){

reply = "Function parameters are variables defined in the function declaration that receive values when the function is called. They act as placeholders for input data. A function can have zero, one, or multiple parameters. Parameters improve the flexibility and reusability of functions. They exist only within the function scope.";

}

else if(message.toLowerCase().includes("function arguments")){

reply = "Function arguments are the actual values passed to a function when it is called. These values are assigned to the corresponding parameters inside the function. JavaScript allows any number of arguments regardless of the declared parameters. Arguments provide the input required for function execution. They make functions dynamic and reusable.";

}

else if(message.toLowerCase().includes("difference between parameters and arguments")){

reply = "Parameters are the variables declared in the function definition, whereas arguments are the actual values passed during the function call. Parameters act as placeholders, while arguments supply real data. For example, in function add(a, b), 'a' and 'b' are parameters, and add(10, 20) uses 10 and 20 as arguments. Understanding this difference is important in JavaScript interviews.";

}

else if(message.toLowerCase().includes("return statement")){

reply = "The return statement is used to send a value back from a function to the caller. Once the return statement is executed, the function immediately stops executing. A function can return any data type, including numbers, strings, objects, arrays, or functions. If no value is returned, JavaScript automatically returns undefined. The return statement improves function reusability.";

}

else if(message.toLowerCase().includes("anonymous functions")){

reply = "An anonymous function is a function without a name. It is commonly assigned to a variable or passed as an argument to another function. Anonymous functions are widely used in callbacks, event handlers, and asynchronous programming. They help write concise and flexible code. Modern JavaScript uses anonymous functions extensively.";

}

else if(message.toLowerCase().includes("arrow functions")){

reply = "Arrow functions are a shorter syntax for writing functions introduced in ES6. They use the => operator instead of the function keyword. Arrow functions automatically inherit the this value from their surrounding scope. They are commonly used in callbacks, array methods, and modern JavaScript applications. Arrow functions make code cleaner and more readable.";

}

else if(message.toLowerCase().includes("difference between normal function and arrow function")){

reply = "Normal functions have their own this value, whereas arrow functions inherit this from the surrounding lexical scope. Normal functions can be used as constructors, but arrow functions cannot. Arrow functions provide shorter syntax and are ideal for callbacks. Normal functions are better when dynamic this binding is required. Choosing the correct function type depends on the use case.";

}

else if(message.toLowerCase().includes("callback functions")){

reply = "A callback function is a function passed as an argument to another function and executed later. Callbacks are commonly used for asynchronous operations, event handling, and array methods like map() and filter(). They allow JavaScript to perform tasks after another operation completes. Callback functions improve flexibility and code reuse. They are a fundamental concept in JavaScript programming.";

}
else if(message.toLowerCase().includes("higher order functions") || message.toLowerCase().includes("higher-order functions")){

reply = "A Higher-Order Function is a function that either accepts another function as an argument or returns a function as its result. Examples include map(), filter(), reduce(), and forEach(). Higher-order functions help write reusable and cleaner code. They are widely used in functional programming. Modern JavaScript applications use higher-order functions extensively.";

}

else if(message.toLowerCase().includes("iife") || message.toLowerCase().includes("immediately invoked function expression")){

reply = "An IIFE stands for Immediately Invoked Function Expression. It is a function that executes immediately after it is created without being called separately. IIFEs are commonly used to avoid polluting the global scope and to create private variables. Before ES6 modules became popular, IIFEs were widely used for encapsulation. They improve code organization and prevent variable conflicts.";

}

else if(message.toLowerCase().includes("function hoisting")){

reply = "Function hoisting is a JavaScript behavior where function declarations are moved to the top of their scope during execution. This allows developers to call a function before its actual declaration in the code. Function expressions and arrow functions are not fully hoisted like function declarations. Understanding hoisting helps avoid unexpected behavior. It is a frequently asked interview topic.";

}

else if(message.toLowerCase().includes("what is scope")){

reply = "Scope defines the area where a variable or function can be accessed in a JavaScript program. It controls the visibility and lifetime of variables. JavaScript supports global scope, local scope, block scope, and lexical scope. Proper use of scope helps avoid variable conflicts and improves code organization. Scope is one of the most important JavaScript concepts.";

}

else if(message.toLowerCase().includes("types of scope in javascript")){

reply = "JavaScript provides four main types of scope: Global Scope, Local Scope, Block Scope, and Lexical Scope. Global variables are accessible everywhere, local variables exist only inside functions, block scope is created using let and const inside curly braces, and lexical scope depends on where functions are defined. Understanding scope is essential for writing secure and maintainable code.";

}

else if(message.toLowerCase().includes("global scope")){

reply = "Global scope refers to variables and functions declared outside any function or block. These variables can be accessed from anywhere in the program. Excessive use of global variables may cause naming conflicts and make applications difficult to maintain. Developers should minimize global variables whenever possible. Proper scope management improves application quality.";

}

else if(message.toLowerCase().includes("local scope")){

reply = "Local scope refers to variables declared inside a function. These variables are accessible only within that specific function and cannot be accessed outside it. Local scope prevents accidental modification of variables by other parts of the program. It improves code security and maintainability. Functions create their own local scope in JavaScript.";

}

else if(message.toLowerCase().includes("block scope")){

reply = "Block scope refers to variables declared inside a pair of curly braces using let or const. These variables are accessible only within that block. Variables declared using var do not have block scope. Block scope improves code safety by limiting variable visibility. It was introduced in ES6 and is widely used in modern JavaScript.";

}

else if(message.toLowerCase().includes("lexical scope")){

reply = "Lexical scope means that a function can access variables from its own scope as well as from its parent scopes. The scope is determined by where the function is written, not where it is called. This concept enables closures in JavaScript. Lexical scope is a core feature of the language. It helps developers understand variable accessibility.";

}

else if(message.toLowerCase().includes("what is hoisting")){

reply = "Hoisting is JavaScript's default behavior of moving declarations to the top of their scope before execution. Function declarations are fully hoisted, while variables declared with var are hoisted but initialized with undefined. Variables declared using let and const are hoisted but remain inaccessible until initialization because of the Temporal Dead Zone. Understanding hoisting helps avoid runtime errors.";

}

else if(message.toLowerCase().includes("temporal dead zone") || message.toLowerCase().includes("tdz")){

reply = "The Temporal Dead Zone (TDZ) is the period between entering a scope and initializing a let or const variable. During this time, accessing the variable results in a ReferenceError. Although let and const are hoisted, they cannot be used before initialization. TDZ improves code safety by preventing accidental access to uninitialized variables. It is an important ES6 feature.";

}

else if(message.toLowerCase().includes("what is closure")){

reply = "A closure is a function that remembers and can access variables from its outer lexical scope even after the outer function has finished executing. Closures are commonly used for data privacy, callbacks, event handlers, and function factories. They allow private variables to exist in JavaScript. Closures are one of the most powerful and frequently asked JavaScript interview concepts.";

}

else if(message.toLowerCase().includes("what is object")){

reply = "An object is a collection of key-value pairs used to store related data and functionality. Keys are called properties, and values can be data or functions known as methods. Objects are one of the fundamental data structures in JavaScript. They help represent real-world entities such as users, products, or employees. Most JavaScript applications rely heavily on objects.";

}

else if(message.toLowerCase().includes("how to create an object")){

reply = "Objects can be created using object literals, the new Object() constructor, constructor functions, ES6 classes, or the Object.create() method. The object literal syntax using curly braces is the simplest and most commonly used approach. Developers choose different methods based on the application requirements. Objects improve code organization and reusability. They are essential in JavaScript programming.";

}

else if(message.toLowerCase().includes("object properties")){

reply = "Object properties are key-value pairs that store information inside an object. Properties can contain any data type, including numbers, strings, arrays, objects, or functions. They can be accessed using dot notation or bracket notation. Developers can add, update, or delete properties at runtime. Object properties make JavaScript objects flexible and dynamic.";

}
else if(message.toLowerCase().includes("object methods")){

reply = "Object methods are functions stored as properties inside an object. They define the behavior or actions that an object can perform. Methods can access other object properties using the this keyword. For example, a user object may have methods like login(), logout(), or displayInfo(). Object methods make JavaScript objects more organized and reusable.";

}

else if(message.toLowerCase().includes("difference between dot notation and bracket notation") || message.toLowerCase().includes("dot notation and bracket notation")){

reply = "Dot notation and bracket notation are two ways to access object properties in JavaScript. Dot notation is simple and commonly used when the property name is known. Bracket notation is useful when the property name is stored in a variable or contains spaces or special characters. Both methods return the same value when used correctly. Developers choose the appropriate notation based on the situation.";

}

else if(message.toLowerCase().includes("this keyword")){

reply = "The this keyword refers to the object that is currently executing the function. Inside an object method, this refers to that object. In regular functions, its value depends on how the function is called, while arrow functions inherit this from their surrounding lexical scope. Understanding this is important for object-oriented programming. It is one of the most frequently asked JavaScript interview topics.";

}

else if(message.toLowerCase().includes("object destructuring")){

reply = "Object destructuring is an ES6 feature that extracts properties from an object and stores them into separate variables. It reduces repetitive code and improves readability. Developers can also rename variables and assign default values during destructuring. Object destructuring is widely used in React and modern JavaScript projects. It simplifies working with complex objects.";

}

else if(message.toLowerCase().includes("object freezing") || message.toLowerCase().includes("object.freeze")){

reply = "Object.freeze() prevents any changes to an object. After freezing, new properties cannot be added, existing properties cannot be modified, and properties cannot be deleted. It provides complete immutability for the object's first level. Developers use Object.freeze() to protect important configuration objects. It improves data integrity in applications.";

}

else if(message.toLowerCase().includes("object sealing") || message.toLowerCase().includes("object.seal")){

reply = "Object.seal() prevents adding or deleting properties from an object but allows modification of existing property values. Unlike Object.freeze(), sealed objects are still editable. It is useful when the object structure should remain fixed while allowing value updates. Object.seal() provides partial protection against accidental modifications. It is commonly used in configuration management.";

}

else if(message.toLowerCase().includes("what are arrays")){

reply = "An array is a special object used to store multiple values in a single variable. Arrays can contain numbers, strings, objects, functions, or mixed data types. Elements are accessed using index numbers starting from zero. JavaScript provides many built-in methods for manipulating arrays efficiently. Arrays are widely used for storing collections of data.";

}

else if(message.toLowerCase().includes("how to create an array")){

reply = "Arrays can be created using square brackets [], the Array constructor, or methods such as Array.of() and Array.from(). The array literal syntax is the simplest and most commonly used approach. Arrays can store any type of data and can grow dynamically. Developers use arrays to manage lists, collections, and grouped information. They are an essential part of JavaScript programming.";

}

else if(message.toLowerCase().includes("array methods in javascript")){

reply = "JavaScript provides many built-in array methods for adding, removing, searching, sorting, and transforming data. Popular methods include push(), pop(), shift(), unshift(), map(), filter(), reduce(), find(), every(), some(), slice(), splice(), sort(), and concat(). These methods simplify array manipulation and reduce manual coding. Array methods are heavily used in modern JavaScript applications.";

}

else if(message.toLowerCase().includes("difference between push and pop") || message.toLowerCase().includes("push() and pop()")){

reply = "The push() method adds one or more elements to the end of an array, while the pop() method removes the last element from the array. Push() increases the array length, whereas pop() decreases it. Both methods modify the original array. They are commonly used for stack operations. Push() and pop() are simple but frequently used array methods.";

}

else if(message.toLowerCase().includes("difference between shift and unshift") || message.toLowerCase().includes("shift() and unshift()")){

reply = "The shift() method removes the first element from an array, while the unshift() method adds one or more elements to the beginning of an array. Both methods modify the original array and change the indexes of existing elements. They are useful when working with queue-like data structures. Shift() decreases the array length, while unshift() increases it.";

}

else if(message.toLowerCase().includes("difference between slice and splice") || message.toLowerCase().includes("slice() and splice()")){

reply = "The slice() method returns a portion of an array without changing the original array. The splice() method adds, removes, or replaces elements and modifies the original array. Slice() is mainly used for copying data, while splice() is used for editing arrays. Understanding this difference is important in JavaScript interviews. Both methods are commonly used in real-world projects.";

}

else if(message.toLowerCase().includes("difference between map and foreach") || message.toLowerCase().includes("map() and foreach()")){

reply = "The map() method creates and returns a new array by applying a function to every element, while forEach() simply executes a function for each element without returning a new array. Map() is useful when data transformation is required. ForEach() is mainly used for iteration and side effects such as printing values. Map() supports method chaining, whereas forEach() does not.";

}

else if(message.toLowerCase().includes("difference between filter and find") || message.toLowerCase().includes("filter() and find()")){

reply = "The filter() method returns a new array containing all elements that satisfy a condition. The find() method returns only the first matching element and stops searching afterward. If no element matches, find() returns undefined, while filter() returns an empty array. Filter() is suitable for multiple results, whereas find() is ideal for locating a single item.";

}

else if(message.toLowerCase().includes("difference between every and some") || message.toLowerCase().includes("every() and some()")){

reply = "The every() method returns true only if all elements satisfy the given condition. The some() method returns true if at least one element satisfies the condition. Both methods stop execution as soon as the result is determined, improving performance. They are commonly used for validation and conditional checking. Every() and some() return boolean values.";

}
else if(message.toLowerCase().includes("what is reduce") || message.toLowerCase().includes("reduce()")){

reply = "The reduce() method executes a callback function on each array element and reduces the array to a single value. It is commonly used for calculating sums, averages, products, or building objects. The reduce() method accepts an accumulator and the current element during each iteration. It returns a single final result after processing the entire array. Reduce() is one of the most powerful array methods in JavaScript.";

}

else if(message.toLowerCase().includes("what is sort") || message.toLowerCase().includes("sort()")){

reply = "The sort() method is used to arrange array elements in ascending or descending order. By default, it sorts values as strings, so numbers often require a custom comparison function. Sort() modifies the original array instead of creating a new one. It is commonly used for sorting names, numbers, and objects. Developers frequently combine sort() with arrow functions for custom sorting.";

}

else if(message.toLowerCase().includes("difference between concat and join") || message.toLowerCase().includes("concat() and join()")){

reply = "The concat() method combines two or more arrays and returns a new array without changing the originals. The join() method converts all array elements into a single string using a specified separator. Concat() works with arrays, whereas join() produces a string. Both methods do not modify the original array. They are commonly used for data manipulation.";

}

else if(message.toLowerCase().includes("what are strings") || message.toLowerCase().includes("what is string")){

reply = "A string is a sequence of characters used to represent text in JavaScript. Strings can be enclosed in single quotes, double quotes, or backticks. JavaScript provides many built-in methods for searching, modifying, and formatting strings. Strings are immutable, meaning their original value cannot be changed after creation. They are one of the most commonly used data types.";

}

else if(message.toLowerCase().includes("string methods in javascript") || message.toLowerCase().includes("string methods")){

reply = "JavaScript provides many useful string methods such as length, toUpperCase(), toLowerCase(), trim(), includes(), startsWith(), endsWith(), replace(), split(), concat(), indexOf(), and slice(). These methods help manipulate and process text efficiently. Most string methods return a new string without modifying the original one. They simplify text handling in JavaScript applications. String methods are frequently used in web development.";

}

else if(message.toLowerCase().includes("difference between substr substring and slice") || message.toLowerCase().includes("substr(), substring(), and slice()")){

reply = "The slice() method extracts a portion of a string using start and end indexes and also supports negative indexes. The substring() method extracts text between two indexes but does not support negative values. The substr() method extracts characters based on a starting index and length, but it is deprecated and should be avoided in modern JavaScript. Developers generally prefer using slice(). Understanding these differences is useful in interviews.";

}

else if(message.toLowerCase().includes("template literals")){

reply = "Template literals are a modern ES6 feature that allows developers to create strings using backticks instead of quotes. They support multi-line strings and embedded expressions using the ${} syntax. Template literals improve code readability and reduce the need for string concatenation. They are widely used in React and modern JavaScript applications. They make dynamic string creation much easier.";

}

else if(message.toLowerCase().includes("string interpolation")){

reply = "String interpolation is the process of embedding variables or expressions directly inside a string using template literals. It uses the ${expression} syntax inside backticks. This approach is cleaner and more readable than using the plus (+) operator for concatenation. String interpolation is widely used for displaying dynamic content. It is one of the useful features introduced in ES6.";

}

else if(message.toLowerCase().includes("what is dom")){

reply = "DOM stands for Document Object Model. It is a programming interface that represents an HTML document as a tree of objects. JavaScript uses the DOM to access, modify, create, or remove HTML elements dynamically. DOM manipulation makes web pages interactive without reloading them. It is one of the core concepts of frontend development.";

}

else if(message.toLowerCase().includes("how to select html elements")){

reply = "JavaScript provides several methods to select HTML elements, including getElementById(), getElementsByClassName(), getElementsByTagName(), querySelector(), and querySelectorAll(). These methods allow developers to access and manipulate webpage elements. The choice depends on whether a single element or multiple elements need to be selected. Selecting elements is the first step in DOM manipulation. It is used in almost every JavaScript application.";

}

else if(message.toLowerCase().includes("difference between getelementbyid and queryselector")){

reply = "The getElementById() method selects an element using its unique ID and returns only one element. The querySelector() method uses CSS selectors and returns the first matching element. QuerySelector() is more flexible because it supports IDs, classes, tags, and complex selectors. GetElementById() is slightly faster for ID selection. Both methods are commonly used in DOM manipulation.";

}

else if(message.toLowerCase().includes("difference between queryselector and queryselectorall")){

reply = "The querySelector() method returns only the first element that matches a CSS selector. The querySelectorAll() method returns all matching elements as a NodeList. Developers use querySelector() when only one element is required and querySelectorAll() when multiple elements need to be processed. QuerySelectorAll() often works with loops for iteration. Both methods support modern CSS selectors.";

}

else if(message.toLowerCase().includes("what is event")){

reply = "An event is an action or occurrence detected by the browser, such as a mouse click, key press, form submission, or page load. JavaScript can listen for these events and execute specific code in response. Events make web pages interactive and responsive. They are handled using event listeners. Event handling is an essential part of frontend development.";

}

else if(message.toLowerCase().includes("types of events in javascript") || message.toLowerCase().includes("types of events")){

reply = "JavaScript supports many types of events, including mouse events, keyboard events, form events, window events, clipboard events, drag-and-drop events, and touch events. Common examples include click, dblclick, keydown, keyup, submit, change, load, and resize. Events allow developers to respond to user interactions. They are widely used in interactive web applications.";

}

else if(message.toLowerCase().includes("event listener")){

reply = "An event listener is a JavaScript function that waits for a specific event to occur on an HTML element and then executes code in response. The addEventListener() method is the preferred way to attach event listeners. Multiple event listeners can be attached to the same element. Event listeners separate JavaScript from HTML, making code cleaner and easier to maintain. They are commonly used in modern web development.";

}
else if(message.toLowerCase().includes("event bubbling")){

reply = "Event Bubbling is the default event propagation mechanism in JavaScript where an event starts from the target element and then moves upward through its parent elements up to the document object. For example, if a button inside a div is clicked, the button event executes first, followed by the div and then the body. Event bubbling is useful for event delegation and reducing the number of event listeners. It is the default behavior of most browser events. Understanding event bubbling is important for frontend development.";

}

else if(message.toLowerCase().includes("event capturing")){

reply = "Event Capturing, also called trickling, is the process where an event travels from the outermost parent element down to the target element. It is the opposite of event bubbling. Event capturing can be enabled by passing true as the third parameter to addEventListener(). It is useful when parent elements need to respond before child elements. Capturing is less commonly used than bubbling.";

}

else if(message.toLowerCase().includes("difference between bubbling and capturing")){

reply = "The main difference is the direction in which the event propagates. In event bubbling, the event travels from the target element to the parent elements. In event capturing, the event travels from the parent elements to the target element. Bubbling is the default event propagation in JavaScript, whereas capturing must be explicitly enabled. Both are important concepts in event handling.";

}

else if(message.toLowerCase().includes("event delegation")){

reply = "Event Delegation is a technique where a single event listener is attached to a parent element instead of multiple child elements. It works because of event bubbling. This approach improves performance, reduces memory usage, and automatically handles dynamically created elements. Event delegation is commonly used in large web applications. It is considered a best practice in JavaScript.";

}

else if(message.toLowerCase().includes("preventdefault")){

reply = "The preventDefault() method prevents the browser's default behavior for an event. For example, it can stop a form from submitting or prevent a link from opening a new page. It allows developers to implement custom behavior instead of the browser's default action. PreventDefault() is commonly used in form validation and single-page applications. It does not stop event propagation.";

}

else if(message.toLowerCase().includes("stoppropagation")){

reply = "The stopPropagation() method stops an event from propagating further through the DOM tree. This means parent elements will not receive the event after it is called. It is useful when only the target element should respond to an event. StopPropagation() affects both bubbling and capturing phases. It is commonly used in nested clickable elements.";

}

else if(message.toLowerCase().includes("what is bom")){

reply = "BOM stands for Browser Object Model. It allows JavaScript to interact with browser features such as the window, history, location, navigator, and screen objects. Unlike the DOM, the BOM is not standardized by W3C. It provides access to browser-specific functionality. Developers use the BOM for navigation, dialogs, timers, and browser information.";

}

else if(message.toLowerCase().includes("difference between dom and bom")){

reply = "The DOM represents the HTML document and allows JavaScript to manipulate webpage content. The BOM represents the browser environment and provides access to browser-related features like the window, history, location, and navigator objects. DOM is standardized, whereas BOM depends on browser implementation. DOM focuses on webpage elements, while BOM focuses on browser functionality. Both are essential in web development.";

}

else if(message.toLowerCase().includes("window object")){

reply = "The window object is the top-level object in the browser and represents the browser window. It provides methods such as alert(), confirm(), prompt(), setTimeout(), and setInterval(). The DOM, BOM, and JavaScript global objects are accessible through the window object. Every global variable becomes a property of the window object in browsers. It is the root object of client-side JavaScript.";

}

else if(message.toLowerCase().includes("document object")){

reply = "The document object represents the HTML document loaded in the browser. It is part of the DOM and provides methods for accessing and modifying webpage elements. Developers use methods like getElementById(), querySelector(), and createElement() through the document object. It enables dynamic webpage updates. The document object is accessed through window.document.";

}

else if(message.toLowerCase().includes("localstorage")){

reply = "LocalStorage is a browser storage mechanism that stores data permanently until it is manually removed. The stored data remains available even after the browser is closed and reopened. LocalStorage stores data as key-value pairs and supports approximately 5 to 10 MB of storage depending on the browser. It is commonly used for saving user preferences, themes, and application settings. LocalStorage is easy to use through JavaScript.";

}

else if(message.toLowerCase().includes("sessionstorage")){

reply = "SessionStorage stores data only for the duration of the current browser tab or window. Once the tab is closed, all stored data is automatically deleted. Like LocalStorage, it stores data as key-value pairs. SessionStorage is commonly used for temporary user information during a browsing session. It provides a simple way to manage short-term client-side data.";

}

else if(message.toLowerCase().includes("difference between localstorage and sessionstorage")){

reply = "The main difference is data persistence. LocalStorage keeps data even after the browser is closed, while SessionStorage removes data when the current browser tab is closed. Both store data as key-value pairs and have similar APIs. LocalStorage is suitable for long-term storage, whereas SessionStorage is used for temporary session data. Choosing the correct storage depends on application requirements.";

}

else if(message.toLowerCase().includes("what are cookies")){

reply = "Cookies are small pieces of data stored in the user's browser by websites. They are mainly used to store login sessions, user preferences, and tracking information. Unlike LocalStorage, cookies are automatically sent to the server with every HTTP request. Cookies have size limitations and can include expiration dates. They play an important role in authentication and session management.";

}

else if(message.toLowerCase().includes("what is json")){

reply = "JSON stands for JavaScript Object Notation. It is a lightweight data-interchange format used to exchange information between applications and servers. JSON stores data as key-value pairs and is easy for both humans and machines to read. It is language-independent and widely used in APIs and web services. Modern web applications rely heavily on JSON for communication.";
}
else if(message.toLowerCase().includes("difference between json and javascript object")){

reply = "JSON and JavaScript Objects look similar but serve different purposes. JSON is a text-based data format used for storing and exchanging data, while a JavaScript Object is an in-memory data structure used within JavaScript programs. JSON keys and string values must be enclosed in double quotes, whereas JavaScript objects allow unquoted keys and can contain functions. JSON cannot store methods, undefined values, or comments. JavaScript objects are more flexible and are widely used in application logic.";

}

else if(message.toLowerCase().includes("json.stringify")){

reply = "JSON.stringify() is a built-in JavaScript method that converts a JavaScript object into a JSON string. It is commonly used before sending data to a server or storing it in LocalStorage. The method preserves object data in a text format that can be transmitted easily. It supports optional formatting for better readability. JSON.stringify() is widely used in API communication.";

}

else if(message.toLowerCase().includes("json.parse")){

reply = "JSON.parse() converts a JSON string into a JavaScript object. It allows JavaScript programs to read and use data received from servers or APIs. If the JSON string is invalid, the method throws an error. Developers often use JSON.parse() together with JSON.stringify(). It is one of the most commonly used methods in modern web applications.";

}

else if(message.toLowerCase().includes("synchronous programming")){

reply = "Synchronous programming executes one task at a time in sequence. Each statement waits until the previous statement finishes before execution continues. This makes the program simple to understand but can block the execution if a task takes a long time. Traditional JavaScript code is synchronous by default. Long-running operations may affect application performance.";

}

else if(message.toLowerCase().includes("asynchronous programming")){

reply = "Asynchronous programming allows multiple tasks to run without blocking the main execution thread. Time-consuming operations such as API requests, timers, and file handling can execute in the background. JavaScript uses callbacks, Promises, and async/await to perform asynchronous tasks. This approach improves application responsiveness and user experience. Modern web applications heavily rely on asynchronous programming.";

}

else if(message.toLowerCase().includes("what is callback")){

reply = "A callback is a function that is passed as an argument to another function and is executed after a specific task is completed. Callbacks are commonly used in asynchronous programming, event handling, and array methods. They help JavaScript perform operations without blocking execution. Although useful, excessive callbacks can make code difficult to read. Modern JavaScript often replaces callbacks with Promises and async/await.";

}

else if(message.toLowerCase().includes("callback hell")){

reply = "Callback Hell occurs when multiple nested callback functions make the code difficult to read and maintain. It often appears in complex asynchronous operations where one callback depends on another. This results in deeply nested code sometimes called the 'Pyramid of Doom'. Developers solve Callback Hell using Promises, async/await, or modular functions. Avoiding Callback Hell improves code readability and maintainability.";

}

else if(message.toLowerCase().includes("what is promise")){

reply = "A Promise is an object that represents the eventual completion or failure of an asynchronous operation. It provides a cleaner alternative to nested callbacks. Promises use the then(), catch(), and finally() methods for handling results and errors. They improve code readability and make asynchronous programming easier. Promises are widely used for API requests and asynchronous tasks.";

}

else if(message.toLowerCase().includes("promise states")){

reply = "A Promise has three possible states: Pending, Fulfilled, and Rejected. Pending means the operation is still in progress. Fulfilled means the operation completed successfully and produced a result. Rejected means an error occurred during execution. Understanding Promise states is essential for handling asynchronous operations correctly.";

}

else if(message.toLowerCase().includes("async and await")){

reply = "Async and await are modern JavaScript features introduced in ES8 to simplify asynchronous programming. The async keyword makes a function return a Promise, while await pauses execution until the Promise is resolved or rejected. They make asynchronous code look similar to synchronous code. This improves readability and reduces complexity. Async and await are widely used in API development.";

}

else if(message.toLowerCase().includes("difference between promise and async") || message.toLowerCase().includes("difference between promise and async/await")){

reply = "Promises use then(), catch(), and finally() methods to handle asynchronous operations, whereas async/await provides a cleaner and more readable syntax. Async/await internally works with Promises but hides much of the complexity. Error handling with try...catch is also simpler using async/await. Both approaches achieve the same goal but async/await is generally preferred in modern JavaScript. Developers choose based on project requirements.";

}

else if(message.toLowerCase().includes("fetch api")){

reply = "The Fetch API is a modern JavaScript interface used to make HTTP requests to servers. It returns a Promise and supports methods such as GET, POST, PUT, and DELETE. Fetch is commonly used to communicate with REST APIs and retrieve JSON data. It replaces the older XMLHttpRequest in most applications. Fetch API is simple, powerful, and widely supported by modern browsers.";

}

else if(message.toLowerCase().includes("what is api")){

reply = "API stands for Application Programming Interface. It allows different software applications to communicate and exchange data with each other. APIs define a set of rules and endpoints for requesting or sending information. REST APIs are commonly used in web development. JavaScript applications frequently use APIs to fetch data from servers or third-party services.";

}

else if(message.toLowerCase().includes("http methods")){

reply = "HTTP methods define the type of operation performed on a server resource. The most common methods are GET, POST, PUT, DELETE, PATCH, HEAD, and OPTIONS. GET retrieves data, POST creates new data, PUT updates existing data, and DELETE removes data. These methods are fundamental in RESTful API development. JavaScript applications use them frequently with the Fetch API.";

}

else if(message.toLowerCase().includes("difference between get and post")){

reply = "GET is used to retrieve data from a server, whereas POST is used to send new data to the server. GET requests send data through the URL and are generally used for fetching information. POST requests send data inside the request body and are more secure for sensitive information. GET requests can be cached, while POST requests are generally not cached. Both methods are essential in web development.";

}
else if(message.toLowerCase().includes("try catch")){

reply = "The try...catch statement is used for exception handling in JavaScript. The code that may generate an error is placed inside the try block, while the catch block handles the error if one occurs. This prevents the application from crashing unexpectedly. Developers use try...catch mainly while working with APIs, JSON parsing, and asynchronous operations. Proper error handling improves application reliability.";

}

else if(message.toLowerCase().includes("throw keyword")){

reply = "The throw keyword is used to create and throw custom errors in JavaScript. It allows developers to generate meaningful error messages based on application logic. The thrown error can be caught using a try...catch block. Throw supports strings, objects, and Error objects. It is useful for input validation and business rule enforcement.";

}

else if(message.toLowerCase().includes("finally block")){

reply = "The finally block executes after the try and catch blocks, regardless of whether an exception occurred. It is commonly used for cleanup tasks such as closing database connections, stopping loaders, or releasing resources. The finally block always executes before the program continues. It improves application stability and resource management. It is optional but very useful in error handling.";

}

else if(message.toLowerCase().includes("what are classes")){

reply = "Classes are blueprints used to create objects in JavaScript. Introduced in ES6, they simplify object-oriented programming by grouping properties and methods together. Classes support constructors, inheritance, and method definitions. They improve code organization and reusability. Modern JavaScript applications commonly use classes for structured development.";

}

else if(message.toLowerCase().includes("what is constructor")){

reply = "A constructor is a special method inside a class that is automatically executed when a new object is created. It is mainly used to initialize object properties. Each class can have only one constructor. Constructors make object creation simple and consistent. They are an important part of object-oriented programming.";

}

else if(message.toLowerCase().includes("what is inheritance")){

reply = "Inheritance is an object-oriented programming concept where one class acquires the properties and methods of another class. JavaScript uses the extends keyword to implement inheritance. It promotes code reuse and reduces duplication. Parent classes share common functionality with child classes. Inheritance is widely used in large-scale applications.";

}

else if(message.toLowerCase().includes("what is polymorphism")){

reply = "Polymorphism allows the same method or interface to behave differently depending on the object using it. Child classes can override methods inherited from parent classes. This provides flexibility and extensibility in object-oriented programming. Polymorphism simplifies application design and maintenance. It is one of the four main OOP principles.";

}

else if(message.toLowerCase().includes("what is encapsulation")){

reply = "Encapsulation is the process of wrapping data and methods together inside a class while restricting direct access to internal details. JavaScript supports encapsulation using classes and private fields. It protects object data from accidental modification. Encapsulation improves security and maintainability. It is a core concept of object-oriented programming.";

}

else if(message.toLowerCase().includes("what is abstraction")){

reply = "Abstraction is the process of hiding implementation details while exposing only the essential functionality to users. It allows developers to focus on what an object does rather than how it works. JavaScript achieves abstraction through classes, functions, and modules. Abstraction simplifies complex systems. It improves code readability and maintainability.";

}

else if(message.toLowerCase().includes("what are modules")){

reply = "Modules allow JavaScript code to be divided into separate reusable files. Each module contains related functionality that can be imported into other files. Modules improve code organization, readability, and maintainability. ES6 introduced native module support using import and export statements. Most modern JavaScript applications are built using modules.";

}

else if(message.toLowerCase().includes("import and export")){

reply = "The export keyword is used to make variables, functions, or classes available outside a module, while the import keyword is used to access them in another file. These keywords enable modular programming and code reuse. They simplify application development by separating functionality into multiple files. Import and export are standard ES6 features. They are heavily used in React, Node.js, and modern JavaScript projects.";

}

else if(message.toLowerCase().includes("strict mode")){

reply = "Strict mode is a special JavaScript mode enabled using 'use strict'. It helps developers write cleaner and more secure code by preventing common mistakes such as using undeclared variables. Strict mode also throws errors for unsafe operations. Most modern JavaScript frameworks use strict mode automatically. It improves code quality and debugging.";

}

else if(message.toLowerCase().includes("what is debounce")){

reply = "Debouncing is a performance optimization technique that delays the execution of a function until a specified period of inactivity has passed. It prevents unnecessary repeated function calls during rapid events like typing or window resizing. Debouncing improves application performance and reduces server requests. It is commonly used in search boxes and autocomplete features. Many JavaScript libraries provide built-in debounce utilities.";

}

else if(message.toLowerCase().includes("what is throttle")){

reply = "Throttling limits how often a function can execute within a specified time interval. Unlike debouncing, throttling ensures that the function executes at regular intervals during continuous events. It is commonly used for scrolling, mouse movement, and resize events. Throttling improves performance while maintaining responsiveness. It is useful in high-frequency event handling.";

}

else if(message.toLowerCase().includes("difference between debounce and throttle")){

reply = "Debouncing waits until the user stops triggering an event before executing the function, whereas throttling executes the function at fixed intervals while the event continues. Debouncing is ideal for search inputs and form validation. Throttling is better for scroll events, animations, and continuous user interactions. Both techniques improve application performance. Choosing the correct approach depends on the use case.";

}

else if(message.toLowerCase().includes("what is currying")){

reply = "Currying is a functional programming technique where a function with multiple parameters is transformed into a series of functions, each accepting one argument. It improves code reusability and flexibility. Currying is commonly used in functional programming libraries. It helps create specialized functions from general ones. JavaScript supports currying using closures.";

}

else if(message.toLowerCase().includes("what is memoization")){

reply = "Memoization is an optimization technique that stores the results of expensive function calls and returns the cached result when the same input occurs again. This avoids repeated calculations and improves performance. Memoization is useful in recursive algorithms and data-intensive applications. It reduces execution time significantly. Many JavaScript frameworks use memoization internally.";

}

else if(message.toLowerCase().includes("what is call")){

reply = "The call() method invokes a function immediately while allowing developers to specify the value of the this keyword. Function arguments are passed individually. Call() is commonly used for method borrowing and controlling execution context. It improves code reuse between objects. It is part of JavaScript's Function object.";

}

else if(message.toLowerCase().includes("what is apply")){

reply = "The apply() method works similarly to call(), but it accepts function arguments as an array instead of separate values. It immediately invokes the function using the specified this value. Apply() is useful when the number of arguments is dynamic. It is commonly used with array operations. Modern JavaScript often prefers the spread operator instead.";

}

else if(message.toLowerCase().includes("what is bind")){

reply = "The bind() method creates and returns a new function with a permanently assigned this value. Unlike call() and apply(), it does not execute the function immediately. The returned function can be executed later whenever needed. Bind() is commonly used in event handlers and callbacks. It ensures the correct object context is maintained.";

}

else if(message.toLowerCase().includes("difference between call apply and bind")){

reply = "Call(), apply(), and bind() all allow developers to control the value of the this keyword. Call() executes the function immediately with individual arguments, apply() executes immediately with arguments passed as an array, while bind() returns a new function without executing it immediately. Each method is useful in different situations. Understanding their differences is a common JavaScript interview topic.";

}

else if(message.toLowerCase().includes("event loop")){

reply = "The Event Loop is the mechanism that allows JavaScript to perform asynchronous operations while remaining single-threaded. It continuously checks the Call Stack and Task Queues to determine when pending tasks can be executed. The Event Loop enables non-blocking behavior in JavaScript. It is fundamental to asynchronous programming. Understanding the Event Loop is important for advanced JavaScript development.";

}

else if(message.toLowerCase().includes("call stack")){

reply = "The Call Stack is a data structure that keeps track of function execution in JavaScript. Functions are pushed onto the stack when called and removed when execution finishes. JavaScript executes one function at a time using the Call Stack. Stack overflow errors occur when too many nested function calls are made. It is a core part of the JavaScript runtime.";

}

else if(message.toLowerCase().includes("microtask queue")){

reply = "The Microtask Queue stores high-priority asynchronous tasks such as Promise callbacks and MutationObserver events. After the Call Stack becomes empty, all microtasks are executed before processing macrotasks. This ensures Promise callbacks execute as soon as possible. The Microtask Queue plays an important role in JavaScript's Event Loop. Understanding it helps explain asynchronous execution order.";

}

else if(message.toLowerCase().includes("macrotask queue")){

reply = "The Macrotask Queue stores asynchronous tasks such as setTimeout(), setInterval(), DOM events, and I/O operations. These tasks are executed only after the Call Stack is empty and all Microtasks have completed. Macrotasks are processed one at a time by the Event Loop. They handle most browser and timer-related operations. Understanding the queue improves asynchronous programming knowledge.";

}

else if(message.toLowerCase().includes("difference between let and const")){

reply = "Both let and const provide block scope in JavaScript. Variables declared with let can be reassigned, whereas variables declared with const cannot be reassigned after initialization. Both prevent redeclaration within the same scope. Developers use const by default and let only when values need to change. This improves code safety and readability.";

}

else if(message.toLowerCase().includes("difference between var and let")){

reply = "The var keyword has function scope and allows redeclaration, while let has block scope and does not allow redeclaration within the same scope. Variables declared with var are initialized with undefined due to hoisting, whereas let variables remain in the Temporal Dead Zone until initialization. Modern JavaScript recommends using let instead of var. Let provides safer variable management.";

}

else if(message.toLowerCase().includes("difference between var and const")){

reply = "The var keyword has function scope, allows redeclaration, and can be reassigned. The const keyword has block scope, does not allow redeclaration, and its value cannot be reassigned after initialization. Const provides better protection against accidental modifications. Modern JavaScript projects prefer const whenever possible. It improves maintainability and code quality.";

}

else if(message.toLowerCase().includes("javascript interview tips")){

reply = "For JavaScript interviews, focus on variables, data types, scope, hoisting, closures, objects, arrays, functions, DOM, events, promises, async/await, APIs, event loop, ES6 features, and object-oriented programming concepts. Practice coding problems regularly and build real-world projects using JavaScript. Be able to explain concepts with practical examples and write clean, optimized code. Strong fundamentals and hands-on experience greatly improve interview performance.";

}

else if(message.toLowerCase().includes("what is react")){

reply = "React is a popular open-source JavaScript library used for building fast and interactive user interfaces. It was developed by Facebook to simplify frontend development. React follows a component-based architecture where the UI is divided into reusable components. It uses a Virtual DOM to improve performance and update only the necessary parts of a webpage. React is widely used for developing Single Page Applications (SPAs).";

}

else if(message.toLowerCase().includes("who developed react")){

reply = "React was developed by Jordan Walke, a software engineer at Facebook, in 2011. It was first used internally by Facebook and later released as an open-source library in 2013. React quickly became popular because of its simplicity and performance. Today, React is maintained by Meta and a large open-source community. It is one of the most widely used frontend libraries in the world.";

}

else if(message.toLowerCase().includes("why is react used")){

reply = "React is used to build fast, dynamic, and interactive user interfaces for web applications. It allows developers to create reusable components, making code easier to maintain. React efficiently updates the user interface using the Virtual DOM, improving application performance. It also supports modern JavaScript features and integrates easily with APIs. Many companies use React to build scalable frontend applications.";

}

else if(message.toLowerCase().includes("features of react")){

reply = "React offers several powerful features such as component-based architecture, Virtual DOM, one-way data binding, JSX, reusable components, and fast rendering. It supports Hooks for state and lifecycle management. React is easy to integrate with other libraries and frameworks. It also provides excellent developer tools and a large ecosystem. These features make React one of the most popular frontend technologies.";

}

else if(message.toLowerCase().includes("advantages of react")){

reply = "React provides high performance through the Virtual DOM and reusable components. It simplifies application development by dividing the UI into smaller manageable components. React has strong community support, excellent documentation, and a large ecosystem of libraries. It supports SEO through server-side rendering with frameworks like Next.js. React also makes application maintenance easier because of its modular structure.";

}

else if(message.toLowerCase().includes("disadvantages of react")){

reply = "React mainly focuses on the user interface and requires additional libraries for routing and state management. Beginners may find JSX and Hooks slightly difficult to understand initially. The React ecosystem changes rapidly, requiring developers to keep learning new concepts. Setting up large applications may require multiple external packages. Despite these limitations, React remains one of the best frontend libraries.";

}

else if(message.toLowerCase().includes("single page application") || message.toLowerCase().includes("spa")){

reply = "A Single Page Application (SPA) is a web application that loads a single HTML page and dynamically updates its content without refreshing the entire page. React is widely used to build SPAs because it updates only the changed parts of the interface. SPAs provide faster navigation and a smoother user experience. Popular examples include Gmail, Facebook, and Netflix. They communicate with servers using APIs.";

}

else if(message.toLowerCase().includes("virtual dom")){

reply = "The Virtual DOM is a lightweight copy of the real DOM maintained by React. Whenever data changes, React first updates the Virtual DOM instead of directly modifying the real DOM. It compares the updated Virtual DOM with the previous version and updates only the changed elements. This process improves application performance and reduces unnecessary rendering. Virtual DOM is one of React's biggest advantages.";

}

else if(message.toLowerCase().includes("how does virtual dom work")){

reply = "When a component's state or props change, React creates a new Virtual DOM tree. It compares the new Virtual DOM with the previous version using a process called Diffing. React identifies only the changed elements and updates those parts in the real DOM. This minimizes expensive DOM operations and improves rendering speed. The entire process is automatic and highly optimized.";

}

else if(message.toLowerCase().includes("difference between dom and virtual dom")){

reply = "The real DOM directly represents the webpage structure and updating it is relatively slow because every change affects the browser rendering process. The Virtual DOM is a lightweight copy maintained in memory by React. React compares Virtual DOM changes before updating the real DOM, reducing unnecessary updates. This makes React applications faster and more efficient. Virtual DOM significantly improves user experience.";

}

else if(message.toLowerCase().includes("what is jsx")){

reply = "JSX stands for JavaScript XML. It is a syntax extension that allows developers to write HTML-like code inside JavaScript files. JSX makes React components easier to read and write. Before execution, Babel converts JSX into regular JavaScript function calls. JSX is not mandatory but is widely used in almost every React project.";

}

else if(message.toLowerCase().includes("why do we use jsx")){

reply = "JSX is used because it makes React code more readable and easier to understand. Developers can write UI elements using HTML-like syntax while still using JavaScript logic. JSX reduces code complexity and improves developer productivity. It also helps React identify UI structure more efficiently. Most React developers prefer JSX because of its simplicity.";

}

else if(message.toLowerCase().includes("difference between jsx and html")){

reply = "JSX looks similar to HTML but has several important differences. JSX uses className instead of class, htmlFor instead of for, and allows JavaScript expressions inside curly braces. Every JSX element must have a single parent element. JSX is compiled into JavaScript using Babel before execution, whereas HTML is interpreted directly by browsers. JSX provides greater flexibility than traditional HTML.";

}

else if(message.toLowerCase().includes("react components")){

reply = "React components are reusable building blocks used to create user interfaces. Each component contains its own structure, logic, and styling. Components help organize applications into smaller, manageable pieces. React applications are built by combining multiple components together. Reusable components improve code maintainability and development speed.";

}

else if(message.toLowerCase().includes("types of react components")){

reply = "React provides two main types of components: Functional Components and Class Components. Functional Components are simple JavaScript functions and are the recommended approach in modern React because they support Hooks. Class Components are ES6 classes that extend React.Component and use lifecycle methods. Today, Functional Components are preferred for most React applications. Both types can render reusable UI elements.";

}
else if(message.toLowerCase().includes("functional components")){

reply = "Functional Components are simple JavaScript functions that return JSX. They are the recommended way to build React applications because they are easier to read, write, and maintain. Functional Components support React Hooks such as useState() and useEffect(), allowing them to manage state and lifecycle behavior. They are lightweight and provide better performance than Class Components in most cases. Modern React applications primarily use Functional Components.";

}

else if(message.toLowerCase().includes("class components")){

reply = "Class Components are ES6 classes that extend React.Component. They use a render() method to return JSX and can manage state using this.state. Lifecycle methods such as componentDidMount(), componentDidUpdate(), and componentWillUnmount() are used to handle different stages of a component's life. Although still supported, Class Components are less common in modern React because Hooks simplify development. Functional Components are now the preferred approach.";

}

else if(message.toLowerCase().includes("difference between functional and class components")){

reply = "Functional Components are JavaScript functions that use Hooks for state and lifecycle management, whereas Class Components are ES6 classes that use lifecycle methods and this.state. Functional Components are shorter, easier to understand, and require less code. Class Components use the this keyword extensively, making them more complex. Modern React development strongly recommends Functional Components because they are simpler and more efficient.";

}

else if(message.toLowerCase().includes("react fragment")){

reply = "A React Fragment is a special component that allows multiple elements to be grouped together without adding an extra HTML element to the DOM. It is written as <React.Fragment> or the shorthand <> </>. Fragments help keep the DOM clean and avoid unnecessary wrapper elements like div tags. They improve code readability and reduce unwanted HTML nesting. React Fragments are commonly used when returning multiple JSX elements.";

}

else if(message.toLowerCase().includes("why use react fragments")){

reply = "React Fragments are used to return multiple JSX elements without creating additional DOM nodes. This keeps the HTML structure cleaner and avoids unnecessary wrapper elements. Fragments improve performance slightly by reducing extra elements in the DOM tree. They also help maintain valid HTML structures inside tables and lists. Developers commonly use the shorthand syntax <> </> for convenience.";

}

else if(message.toLowerCase().includes("what are props")){

reply = "Props, short for Properties, are used to pass data from a parent component to a child component in React. Props are read-only, meaning child components cannot modify them. They help make components reusable by allowing different values to be passed. Props can contain strings, numbers, arrays, objects, functions, or even other React components. They are one of the core concepts of React development.";

}

else if(message.toLowerCase().includes("what are state")){

reply = "State is an object that stores data managed within a React component. Unlike Props, State can change during the component's lifetime and causes the component to re-render when updated. In Functional Components, state is managed using the useState() Hook. State is commonly used for user input, counters, form values, and dynamic UI updates. It allows React applications to become interactive.";

}

else if(message.toLowerCase().includes("difference between props and state")){

reply = "Props are used to pass data from parent components to child components and cannot be modified by the receiving component. State stores data that belongs to a component and can be updated using setState() or useState(). Props make components reusable, while State controls dynamic behavior within a component. Props are read-only, whereas State is mutable. Both are fundamental concepts in React.";

}

else if(message.toLowerCase().includes("what is usestate")){

reply = "useState() is a React Hook used to add state to Functional Components. It returns an array containing the current state value and a function to update that value. Whenever the state changes, React automatically re-renders the component. The useState() Hook simplifies state management without using Class Components. It is one of the most commonly used Hooks in React.";

}

else if(message.toLowerCase().includes("how does usestate work")){

reply = "The useState() Hook initializes a state variable with an initial value and returns both the current value and an updater function. Calling the updater function changes the state and triggers a component re-render. React preserves the updated state between renders automatically. Multiple useState() Hooks can be used inside the same component. This Hook makes Functional Components capable of handling dynamic data.";

}

else if(message.toLowerCase().includes("what is useeffect")){

reply = "useEffect() is a React Hook used to perform side effects inside Functional Components. Side effects include API calls, event listeners, timers, subscriptions, and DOM manipulation. By default, useEffect() runs after every render unless dependencies are specified. It replaces lifecycle methods such as componentDidMount(), componentDidUpdate(), and componentWillUnmount(). It is one of the most important Hooks in React.";

}

else if(message.toLowerCase().includes("why use useeffect")){

reply = "useEffect() is used to perform tasks that occur outside the normal rendering process. Developers commonly use it for fetching API data, updating the document title, starting timers, handling subscriptions, and interacting with external libraries. It keeps side-effect logic separate from UI rendering. This improves code organization and readability. It is essential for building dynamic React applications.";

}

else if(message.toLowerCase().includes("dependencies in useeffect")){

reply = "The dependency array controls when useEffect() executes. If no dependency array is provided, the effect runs after every render. An empty dependency array [] makes it run only once after the initial render. If specific variables are included, the effect runs only when those values change. Proper dependency management improves performance and prevents unnecessary executions.";

}

else if(message.toLowerCase().includes("difference between useeffect and uselayouteffect")){

reply = "Both useEffect() and useLayoutEffect() perform side effects, but they execute at different times. useEffect() runs after the browser has painted the screen, making it suitable for API calls and asynchronous tasks. useLayoutEffect() runs synchronously before the browser updates the screen, making it useful for measuring or modifying the DOM. Most applications primarily use useEffect(). useLayoutEffect() is needed only for specific UI scenarios.";

}

else if(message.toLowerCase().includes("what is useref")){

reply = "useRef() is a React Hook used to create a mutable reference that persists across component renders. It is commonly used to access DOM elements directly, store previous values, or keep mutable data without causing re-renders. Updating a ref does not trigger a component re-render. It is useful for focusing input fields, timers, and integrating with third-party libraries. useRef() is widely used in modern React development.";

}
else if(message.toLowerCase().includes("what is usememo")){

reply = "useMemo() is a React Hook used to optimize performance by memoizing expensive calculations. It stores the result of a function and returns the cached value until its dependencies change. This prevents unnecessary recalculation during component re-renders. useMemo() is useful when dealing with complex computations or large data processing. It should be used only when performance optimization is required.";

}

else if(message.toLowerCase().includes("what is usecallback")){

reply = "useCallback() is a React Hook used to memoize functions and prevent unnecessary function recreation during component re-renders. It returns the same function reference until its dependencies change. It is commonly used when passing callback functions to optimized child components. useCallback() helps improve performance in large React applications. It works together with React.memo() for optimization.";

}

else if(message.toLowerCase().includes("difference between usememo and usecallback")){

reply = "useMemo() is used to memoize the result of a calculation, whereas useCallback() is used to memoize a function itself. useMemo() returns a value, while useCallback() returns a function. Both Hooks help prevent unnecessary work during re-rendering. useMemo() is useful for expensive calculations, and useCallback() is useful when passing functions as props. Both improve React application performance.";

}

else if(message.toLowerCase().includes("what is usecontext")){

reply = "useContext() is a React Hook used to access data from the Context API without passing props manually through multiple components. It allows components to share global data such as user information, themes, authentication status, and language settings. useContext() makes data sharing easier and reduces prop drilling. It is commonly used in medium-sized React applications. It provides a simple alternative to complex state management.";

}

else if(message.toLowerCase().includes("what is context api")){

reply = "Context API is a built-in React feature used for sharing data globally across components without passing props at every level. It consists of createContext(), Provider, and Consumer or useContext(). Context API is useful for managing global states like authentication, themes, and user settings. It reduces unnecessary prop passing between components. It is included directly in React and does not require external libraries.";

}

else if(message.toLowerCase().includes("why use context api")){

reply = "Context API is used to solve the problem of prop drilling, where data needs to be passed through many unnecessary component levels. It provides a centralized way to share common data across the application. Context API improves code readability and reduces component dependency. It is suitable for small and medium-level global state management. For very complex applications, Redux or other state libraries may be preferred.";

}

else if(message.toLowerCase().includes("what is react router")){

reply = "React Router is a library used for handling navigation and routing in React applications. It allows developers to create multiple pages or views inside a Single Page Application without refreshing the browser. React Router provides components like BrowserRouter, Routes, Route, Link, and hooks like useNavigate(). It makes client-side routing simple and efficient. It is one of the most commonly used React libraries.";

}

else if(message.toLowerCase().includes("how react router works")){

reply = "React Router works by monitoring the browser URL and rendering the component associated with the matching route. It uses client-side routing to change views without reloading the entire page. Components like Routes and Route define the mapping between URLs and components. Navigation can be handled using Link or useNavigate(). This provides a smooth SPA experience similar to traditional multi-page websites.";

}

else if(message.toLowerCase().includes("what is browserrouter")){

reply = "BrowserRouter is a React Router component that uses the HTML5 history API to keep the UI synchronized with the browser URL. It enables client-side routing in React applications. BrowserRouter should wrap the main application component to provide routing functionality. It allows navigation without full page refreshes. It is the most commonly used router in React projects.";

}

else if(message.toLowerCase().includes("what are routes")){

reply = "Routes is a React Router component used to group multiple Route definitions together. It checks the current URL and renders the matching component. Routes replaced the older Switch component in React Router v6. It ensures that only the correct route component is displayed. Routes helps organize application navigation structure.";

}

else if(message.toLowerCase().includes("what is route")){

reply = "Route is a React Router component that connects a URL path with a specific React component. It defines which component should be displayed when a user visits a particular URL. Route is placed inside the Routes component. It supports properties like path and element. Routes are essential for building navigation in React applications.";

}

else if(message.toLowerCase().includes("what is link")){

reply = "Link is a React Router component used to navigate between different routes without refreshing the webpage. It works similar to the HTML anchor tag but provides client-side navigation. Link improves user experience by maintaining the Single Page Application behavior. It is commonly used in navigation menus and buttons. It accepts a 'to' property to specify the destination route.";

}

else if(message.toLowerCase().includes("what is navlink")){

reply = "NavLink is a special version of Link used mainly for navigation menus. It provides additional functionality to identify the currently active route. Developers can apply different styles to active links using NavLink. It improves user experience by showing which page is currently selected. It is commonly used in headers, sidebars, and menus.";

}

else if(message.toLowerCase().includes("difference between link and navlink")){

reply = "Both Link and NavLink are used for navigation in React Router. Link simply navigates to another route, while NavLink provides information about the active route. NavLink is preferred for menus where active styling is required. Link is used for simple navigation links. Both prevent full page reloads and support SPA behavior.";

}

else if(message.toLowerCase().includes("usenavigate")){

reply = "useNavigate() is a React Router Hook used for programmatic navigation between routes. It allows developers to navigate users after actions such as login, form submission, or button clicks. Unlike Link, useNavigate() is used inside JavaScript logic. It provides methods to move forward, backward, or redirect users. It is commonly used in authentication flows.";

}
else if(message.toLowerCase().includes("dynamic routes")){

reply = "Dynamic routes are routes where a part of the URL changes based on data or user input. They are created using parameters like :id in React Router. Dynamic routes are commonly used for product pages, user profiles, and blog details. React Router provides the useParams() Hook to access dynamic values. They help create flexible and reusable pages.";

}

else if(message.toLowerCase().includes("useparams")){

reply = "useParams() is a React Router Hook used to access parameters from dynamic routes. It returns an object containing the values defined in the URL path. For example, a product ID from /product/:id can be accessed using useParams(). It helps display specific data based on the URL. It is commonly used with API calls for fetching dynamic content.";

}

else if(message.toLowerCase().includes("nested routing")){

reply = "Nested routing allows one route to contain child routes inside it. It is useful for creating complex layouts where multiple pages share a common structure. For example, a dashboard can have nested routes like profile, settings, and reports. React Router supports nested routes using the Outlet component. It improves application organization and navigation structure.";

}

else if(message.toLowerCase().includes("conditional rendering")){

reply = "Conditional rendering in React means displaying different UI elements based on specific conditions. It works similar to JavaScript conditional statements like if, else, ternary operators, and logical operators. It is commonly used for showing login/logout buttons, loading messages, and error states. Conditional rendering makes React applications dynamic and interactive. It allows components to respond to changing data.";

}

else if(message.toLowerCase().includes("different ways of conditional rendering")){

reply = "React supports multiple ways of conditional rendering including if-else statements, ternary operators, logical AND (&&) operators, and switch statements. The ternary operator is commonly used for simple conditions inside JSX. Logical operators are useful when displaying content only when a condition is true. Developers choose the approach based on complexity and readability. Proper conditional rendering improves user experience.";

}

else if(message.toLowerCase().includes("lists in react")){

reply = "Lists in React are used to display collections of data dynamically. Developers commonly use JavaScript array methods like map() to create multiple JSX elements from data. Each list item should have a unique key property for efficient rendering. Lists are commonly used for displaying products, users, comments, and menu items. React makes dynamic list rendering simple and efficient.";

}

else if(message.toLowerCase().includes("why key is used in react")){

reply = "Keys are special attributes used by React to identify elements in a list. They help React efficiently update, add, or remove elements during the rendering process. Keys should be unique and stable for each item. Using proper keys improves performance and prevents unexpected UI behavior. Keys are commonly required when rendering arrays using map().";

}

else if(message.toLowerCase().includes("rules for react keys")){

reply = "React keys should always be unique among sibling elements and should remain consistent between renders. Developers should avoid using array indexes as keys when list items can change. Stable IDs from database records are the best choice for keys. Keys should not be generated randomly because it affects React optimization. Proper keys improve reconciliation performance.";

}

else if(message.toLowerCase().includes("event handling in react")){

reply = "Event handling in React allows components to respond to user actions such as clicks, typing, and form submissions. React uses camelCase event names like onClick and onChange instead of HTML lowercase events. Event handlers are passed as functions rather than strings. React uses Synthetic Events to provide a consistent event system across browsers. Event handling makes applications interactive.";

}

else if(message.toLowerCase().includes("difference between html events and react events")){

reply = "HTML events are written using lowercase attributes like onclick, while React events use camelCase syntax like onClick. HTML event handlers are usually written as strings, whereas React uses JavaScript functions. React events are handled through a Synthetic Event system for better browser compatibility. React event handling follows JavaScript conventions. This makes React applications easier to maintain.";

}

else if(message.toLowerCase().includes("synthetic event")){

reply = "Synthetic Event is a wrapper around the browser's native event system provided by React. It provides consistent behavior across different browsers. React creates Synthetic Events to improve performance and simplify event handling. Developers can access properties like target, type, and preventDefault() similar to normal browser events. It allows React applications to handle events efficiently.";

}

else if(message.toLowerCase().includes("form handling in react")){

reply = "Form handling in React involves managing input values, validation, and submission using component state. Developers commonly use the useState() Hook to store form data. React forms are usually controlled components where React manages the input values. Event handlers like onChange and onSubmit are used to update and submit data. Proper form handling improves user experience and data validation.";

}

else if(message.toLowerCase().includes("controlled components")){

reply = "Controlled Components are form elements whose values are controlled by React state. The input value is stored in state and updated using event handlers like onChange. React becomes the single source of truth for form data. Controlled components provide better validation and control over user input. They are the recommended approach for handling forms in React.";

}

else if(message.toLowerCase().includes("uncontrolled components")){

reply = "Uncontrolled Components are form elements where the DOM itself manages the input values instead of React state. Developers use useRef() to access their values when needed. They require less code compared to controlled components. However, they provide less control over validation and dynamic updates. They are useful for simple forms or integrating third-party libraries.";

}

else if(message.toLowerCase().includes("difference between controlled and uncontrolled components")){

reply = "Controlled Components store form data in React state, while Uncontrolled Components store data in the DOM. Controlled components provide better control, validation, and dynamic behavior. Uncontrolled components require less code and use refs to access values. Controlled components are preferred for complex forms. The choice depends on application requirements.";

}

else if(message.toLowerCase().includes("lifting state up")){

reply = "Lifting state up is a React technique where state is moved from a child component to the nearest common parent component. This allows multiple child components to share and update the same data. The parent component becomes the single source of truth. It improves data consistency between components. It is commonly used when sibling components need to communicate.";

}
else if(message.toLowerCase().includes("prop drilling")){

reply = "Prop drilling is the process of passing data from a parent component to deeply nested child components through multiple intermediate components. It can make code difficult to maintain because components receive props they do not actually need. Prop drilling increases component dependency and reduces readability. It is common in large React applications. Context API and state management libraries are used to solve this problem.";

}

else if(message.toLowerCase().includes("how to avoid prop drilling")){

reply = "Prop drilling can be avoided using solutions like Context API, Redux, Zustand, or other state management libraries. Context API allows components to access shared data directly without passing props through every level. Global state management tools provide centralized data handling. Choosing the right solution depends on application size and complexity. Avoiding unnecessary prop passing improves code maintainability.";

}

else if(message.toLowerCase().includes("react strictmode") || message.toLowerCase().includes("react.strictmode")){

reply = "React.StrictMode is a development tool used to identify potential problems in React applications. It does not affect the production build and only works in development mode. StrictMode helps detect unsafe lifecycle methods, side effects, and deprecated APIs. It intentionally runs some functions twice in development to identify issues. It improves code quality and debugging.";

}

else if(message.toLowerCase().includes("react.memo")){

reply = "React.memo() is a performance optimization technique that prevents unnecessary re-rendering of functional components. It compares the previous and new props and re-renders the component only when props change. It is useful when a component receives the same props frequently. React.memo() helps improve performance in large applications. It works well with useCallback() for optimizing child components.";

}

else if(message.toLowerCase().includes("why use react.memo")){

reply = "React.memo() is used to avoid unnecessary component rendering and improve application performance. When parent components re-render, child components wrapped with React.memo() only update if their props have changed. It reduces rendering work and improves efficiency. It is especially useful for expensive components or large lists. Developers should use it only when performance optimization is required.";

}

else if(message.toLowerCase().includes("lazy loading in react")){

reply = "Lazy loading is a technique where components are loaded only when they are required instead of loading the entire application at once. It improves initial loading speed and reduces bundle size. React supports lazy loading using React.lazy(). It is commonly used for large applications with multiple routes. Lazy loading improves performance and user experience.";

}

else if(message.toLowerCase().includes("react.lazy")){

reply = "React.lazy() is a React feature used to load components dynamically when they are needed. It works with JavaScript dynamic import() and helps implement code splitting. Instead of loading all components initially, React loads them on demand. React.lazy() improves application startup performance. It is commonly used with Suspense.";

}

else if(message.toLowerCase().includes("what is suspense")){

reply = "Suspense is a React component used to display fallback content while waiting for lazy-loaded components or asynchronous operations. It improves user experience by showing loading indicators during delays. Suspense works with React.lazy() for component-level code splitting. It helps manage loading states in React applications. Modern React uses Suspense extensively for better performance.";

}

else if(message.toLowerCase().includes("code splitting")){

reply = "Code splitting is a performance optimization technique that divides a large JavaScript bundle into smaller chunks. These chunks are loaded only when required instead of loading everything at the beginning. React supports code splitting using React.lazy() and dynamic imports. It improves application loading speed. Code splitting is important for large-scale React applications.";

}

else if(message.toLowerCase().includes("reconciliation in react")){

reply = "Reconciliation is the process React uses to compare the previous Virtual DOM with the updated Virtual DOM. React identifies the minimum number of changes required and updates only those elements in the real DOM. This process improves performance and makes rendering efficient. Reconciliation uses a Diffing algorithm to compare component trees. It is a core concept behind React's fast updates.";

}

else if(message.toLowerCase().includes("react fiber")){

reply = "React Fiber is the internal architecture introduced in React 16 to improve rendering performance. It allows React to break rendering work into smaller tasks and prioritize important updates. Fiber enables features like concurrent rendering and smoother user interactions. It replaces the older reconciliation algorithm. React Fiber makes applications more responsive and efficient.";

}

else if(message.toLowerCase().includes("hydration in react")){

reply = "Hydration is the process of attaching React functionality and event handlers to HTML that was already rendered on the server. It is commonly used in Server-Side Rendering applications. Hydration allows static HTML to become interactive without rebuilding the entire page. It improves initial loading performance and SEO. Frameworks like Next.js use hydration extensively.";

}

else if(message.toLowerCase().includes("server side rendering") || message.toLowerCase().includes("ssr")){

reply = "Server-Side Rendering (SSR) is a technique where React components are rendered on the server and sent as HTML to the browser. It improves initial page load speed and search engine optimization. After loading, React hydrates the page to make it interactive. SSR is commonly used for content-heavy websites. Next.js provides built-in support for SSR.";

}

else if(message.toLowerCase().includes("difference between csr and ssr")){

reply = "Client-Side Rendering (CSR) renders the application completely in the browser using JavaScript, while Server-Side Rendering (SSR) generates HTML on the server before sending it to the browser. CSR provides faster navigation after loading, while SSR improves initial loading speed and SEO. React applications commonly use CSR, whereas frameworks like Next.js support SSR. The choice depends on project requirements.";

}

else if(message.toLowerCase().includes("what is next.js")){

reply = "Next.js is a React-based framework used for building fast and scalable web applications. It provides features like Server-Side Rendering, Static Site Generation, routing, API routes, and performance optimization. Next.js simplifies React development by providing a complete application structure. It is widely used for production-level applications. Companies use Next.js to improve SEO and performance.";

}

else if(message.toLowerCase().includes("difference between react and next.js")){

reply = "React is a JavaScript library mainly used for building user interfaces, while Next.js is a full React framework that provides additional features. React requires external libraries for routing and SSR, whereas Next.js provides built-in routing and rendering solutions. React is more flexible, while Next.js provides a structured development approach. Both are widely used for modern web development.";

}
else if(message.toLowerCase().includes("what is redux")){

reply = "Redux is a state management library used to manage and share application state in JavaScript applications. It provides a centralized store where all application data is maintained. Redux follows a predictable state management pattern using actions and reducers. It is commonly used with React for managing complex application states. Redux helps make large applications easier to maintain and debug.";

}

else if(message.toLowerCase().includes("why use redux")){

reply = "Redux is used when an application has complex state management requirements. It provides a single source of truth, making data flow predictable and easier to track. Redux avoids excessive prop drilling by allowing components to access global state directly. It also provides powerful debugging tools. Large applications commonly use Redux for better state organization.";

}

else if(message.toLowerCase().includes("redux store")){

reply = "The Redux Store is a centralized container that holds the complete state of a React application. All components can access data from the store using React Redux hooks. The store can only be updated through actions and reducers. It provides a single source of truth for application data. A Redux application usually has only one store.";

}

else if(message.toLowerCase().includes("what are actions in redux")){

reply = "Actions are plain JavaScript objects that describe what changes should happen in the Redux state. Every action must contain a type property that identifies the operation. Actions are dispatched to the Redux store to trigger state updates. They do not directly modify the state. Reducers handle actions and update the store accordingly.";

}

else if(message.toLowerCase().includes("what are reducers")){

reply = "Reducers are pure functions in Redux that determine how the application state changes based on dispatched actions. They receive the current state and an action as input and return a new state. Reducers should not directly modify the existing state. They keep state updates predictable and organized. Reducers are the core logic of Redux state management.";

}

else if(message.toLowerCase().includes("what is dispatch")){

reply = "Dispatch is a Redux method used to send actions to the Redux store. When an action is dispatched, Redux passes it to the reducer, which updates the state accordingly. Components use dispatch to trigger state changes. It acts as a communication method between components and the Redux store. Dispatch makes state updates predictable.";

}

else if(message.toLowerCase().includes("redux toolkit")){

reply = "Redux Toolkit is the official recommended way to write Redux code. It simplifies Redux development by reducing boilerplate code and providing built-in utilities. It includes features like createSlice(), configureStore(), and createAsyncThunk(). Redux Toolkit makes state management easier and more efficient. Modern React applications prefer Redux Toolkit over traditional Redux.";

}

else if(message.toLowerCase().includes("difference between redux and context api")){

reply = "Context API is a built-in React feature mainly used for sharing simple global data, while Redux is a dedicated state management library for complex applications. Redux provides advanced features like middleware, debugging tools, and structured state updates. Context API is simpler and requires less setup. Redux is preferred for large-scale applications with complex state logic.";

}

else if(message.toLowerCase().includes("api integration in react")){

reply = "API integration in React is the process of connecting a React application with backend services to send and receive data. Developers commonly use Fetch API or Axios for making HTTP requests. API integration is used for login systems, product data, user information, and dynamic content. Data received from APIs is usually stored in component state. Proper API handling improves application functionality.";

}

else if(message.toLowerCase().includes("how to fetch api data in react")){

reply = "API data can be fetched in React using Fetch API or Axios inside the useEffect() Hook. The request is usually made when the component loads, and the received data is stored using useState(). Developers handle loading and error states for better user experience. API calls are commonly performed asynchronously using promises or async/await. Fetching data is one of the most common tasks in React applications.";

}

else if(message.toLowerCase().includes("what is axios")){

reply = "Axios is a popular JavaScript library used for making HTTP requests from frontend applications. It supports GET, POST, PUT, DELETE, and other HTTP methods. Axios automatically converts JSON responses and provides better error handling compared to Fetch API. It supports request and response interceptors. Axios is widely used in React applications for API communication.";

}

else if(message.toLowerCase().includes("difference between fetch and axios")){

reply = "Fetch API is a built-in browser feature, while Axios is an external library that needs to be installed. Axios automatically handles JSON conversion, whereas Fetch requires response.json(). Axios provides better error handling and supports interceptors. Fetch is lightweight and does not require additional dependencies. Both are used for making HTTP requests in React applications.";

}

else if(message.toLowerCase().includes("what is cors")){

reply = "CORS stands for Cross-Origin Resource Sharing. It is a browser security mechanism that controls whether a frontend application can access resources from a different domain. When frontend and backend run on different servers, CORS permissions must be configured. Backend servers usually define allowed origins, methods, and headers. Proper CORS configuration enables secure API communication.";

}

else if(message.toLowerCase().includes("error handling in react")){

reply = "Error handling in React involves managing runtime errors, API failures, and unexpected application issues. Developers handle errors using try-catch blocks, error states, and Error Boundaries. API requests commonly use catch blocks to handle failed responses. Proper error handling improves user experience by showing meaningful messages. It also helps developers debug applications effectively.";

}

else if(message.toLowerCase().includes("error boundaries")){

reply = "Error Boundaries are React components used to catch JavaScript errors in child components and display a fallback UI instead of crashing the entire application. They are implemented using Class Components with lifecycle methods like componentDidCatch(). Error Boundaries do not catch errors inside event handlers or asynchronous code. They improve application stability. They are commonly used in large React applications.";

}

else if(message.toLowerCase().includes("difference between error boundaries and try catch")){

reply = "try-catch is used to handle errors in regular JavaScript code, asynchronous operations, and event handlers. Error Boundaries are specifically designed to catch errors during React component rendering and lifecycle methods. try-catch works at the code level, while Error Boundaries work at the component level. Both improve application reliability. They are used for different error-handling situations.";

}

else if(message.toLowerCase().includes("higher order component") || message.toLowerCase().includes("hoc")){

reply = "A Higher Order Component (HOC) is a function that takes a component as input and returns a new enhanced component. HOCs are used to reuse component logic without duplicating code. They were commonly used before React Hooks were introduced. Examples include authentication wrappers and permission-based components. Hooks have replaced many HOC use cases in modern React.";

}
else if(message.toLowerCase().includes("render props")){

reply = "Render Props is a React technique where a component receives a function as a prop and uses that function to determine what should be rendered. It allows sharing logic between components without duplicating code. Render Props were commonly used before Hooks were introduced. They provide flexibility by allowing components to control rendering behavior. Modern React applications usually prefer Hooks for reusable logic.";

}

else if(message.toLowerCase().includes("difference between hoc and hooks")){

reply = "HOC and Hooks are both used for sharing reusable logic between React components. HOCs create a new enhanced component by wrapping an existing component, while Hooks allow logic reuse directly inside Functional Components. Hooks provide cleaner code and avoid wrapper component complexity. HOCs are still used in some libraries, but Hooks are preferred in modern React development. Hooks improve readability and maintainability.";

}

else if(message.toLowerCase().includes("custom hooks")){

reply = "Custom Hooks are reusable JavaScript functions that allow developers to share stateful logic between multiple React components. They are created using existing React Hooks like useState and useEffect. Custom Hooks must start with the word 'use'. They help organize complex logic and reduce code duplication. They are widely used in modern React applications.";

}

else if(message.toLowerCase().includes("how to create custom hook")){

reply = "A Custom Hook is created by defining a JavaScript function whose name starts with 'use'. Inside the function, developers can use built-in Hooks like useState(), useEffect(), or useRef(). The Hook can return values or functions that components can use. Custom Hooks help separate business logic from UI components. They improve code reuse and maintainability.";

}

else if(message.toLowerCase().includes("what is usereducer")){

reply = "useReducer() is a React Hook used for managing complex state logic in Functional Components. It works similarly to Redux by using a reducer function and actions to update state. It is useful when state updates depend on multiple conditions or previous values. useReducer returns the current state and a dispatch function. It helps organize complicated state management.";

}

else if(message.toLowerCase().includes("difference between usestate and usereducer")){

reply = "useState() is suitable for managing simple state values like strings, numbers, and booleans. useReducer() is better for complex state logic involving multiple values and actions. useState directly updates state using a setter function, while useReducer uses dispatch and reducer functions. Both Hooks manage state in Functional Components. The choice depends on application complexity.";

}

else if(message.toLowerCase().includes("useimperativehandle")){

reply = "useImperativeHandle() is a React Hook used to customize the values and methods exposed through a ref from a child component to a parent component. It is commonly used with forwardRef(). It allows controlled access to child component functionality. Developers use it when a parent needs to trigger specific child actions. It should be used carefully because React encourages declarative programming.";

}

else if(message.toLowerCase().includes("forwardref")){

reply = "forwardRef() is a React function that allows a parent component to pass a ref to a child component. Normally, refs cannot be directly passed to Functional Components. forwardRef() enables components to expose DOM elements or custom methods to their parents. It is commonly used with input fields and reusable UI components. It works together with useImperativeHandle().";

}

else if(message.toLowerCase().includes("difference between useref and forwardref")){

reply = "useRef() creates and manages refs inside a component, while forwardRef() allows refs to be passed from a parent component to a child component. useRef is mainly used for accessing DOM elements or storing mutable values. forwardRef is used for sharing refs between components. Both are useful for advanced component communication. They are commonly used together in reusable components.";

}

else if(message.toLowerCase().includes("useid")){

reply = "useId() is a React Hook introduced in React 18 that generates unique IDs for components. It is mainly used for accessibility attributes like labels and input fields. useId() ensures consistent IDs during server-side rendering and hydration. It avoids ID conflicts in large applications. It should not be used for generating list keys.";

}

else if(message.toLowerCase().includes("usetransition")){

reply = "useTransition() is a React 18 Hook used to mark certain state updates as non-urgent. It allows React to keep the user interface responsive during heavy updates. It returns a pending state and a function to start transitions. It is useful for improving performance during expensive rendering operations. It helps create smoother user experiences.";

}

else if(message.toLowerCase().includes("usedeferredvalue")){

reply = "useDeferredValue() is a React 18 Hook used to delay updating a value until more important updates are completed. It helps optimize rendering performance for expensive UI updates. The Hook returns a deferred version of a value. It is useful for search filtering, large lists, and heavy computations. It improves application responsiveness.";

}

else if(message.toLowerCase().includes("react devtools")){

reply = "React DevTools is a browser extension used for debugging React applications. It allows developers to inspect components, props, state, hooks, and component hierarchy. It helps identify performance issues and understand application behavior. React DevTools is available for Chrome and Firefox. It is an essential tool for React developers.";

}

else if(message.toLowerCase().includes("what is vite")){

reply = "Vite is a modern frontend build tool used for developing React and other JavaScript applications. It provides extremely fast development startup and instant hot module replacement. Vite uses native ES modules during development for better performance. It is faster than traditional tools like Create React App. Many modern React projects use Vite as the default setup.";

}

else if(message.toLowerCase().includes("difference between vite and create react app")){

reply = "Vite and Create React App are tools used to set up React projects. Vite provides faster startup, faster builds, and modern development features using native ES modules. Create React App uses Webpack and is slower for large projects. Vite has become more popular because of its performance advantages. Both tools help developers create React applications.";

}

else if(message.toLowerCase().includes("what is npm")){

reply = "npm stands for Node Package Manager. It is used to install, manage, and share JavaScript packages and dependencies. npm comes automatically with Node.js installation. Developers use npm commands to install libraries like React, Axios, and Redux. It also helps manage project scripts and versions.";

}

else if(message.toLowerCase().includes("what is npx")){

reply = "npx stands for Node Package Execute. It allows developers to run npm packages directly without installing them globally. It is commonly used for creating new projects, such as running React project setup commands. npx always uses the latest or specified package version. It helps avoid unnecessary global installations.";

}

else if(message.toLowerCase().includes("difference between npm and npx")){

reply = "npm is used to install and manage packages, while npx is used to execute packages directly. npm installs dependencies into a project or globally, whereas npx runs commands without permanent installation. npm is mainly used for package management. npx is commonly used for running project creation tools. Both are important tools in modern JavaScript development.";

}
else if(message.toLowerCase().includes("package.json")){

reply = "package.json is a configuration file used in Node.js and React projects. It contains project information, dependencies, scripts, version details, and configuration settings. npm uses this file to manage installed packages and run commands. Developers can define commands like start, build, and test inside package.json. It is one of the most important files in a React project.";

}

else if(message.toLowerCase().includes("node_modules")){

reply = "node_modules is a folder that contains all installed project dependencies and packages. When developers run npm install, required libraries are downloaded into this folder. It can contain thousands of files because React applications depend on many packages. The node_modules folder is usually not uploaded to GitHub because it can be recreated using package.json. It is essential for running JavaScript projects locally.";

}

else if(message.toLowerCase().includes("what is babel")){

reply = "Babel is a JavaScript compiler used to convert modern JavaScript and JSX code into browser-compatible JavaScript. React uses Babel to transform JSX syntax into regular JavaScript. It allows developers to use modern ES6+ features even if browsers do not support them completely. Babel improves compatibility across different environments. It works as an important part of the React build process.";

}

else if(message.toLowerCase().includes("what is webpack")){

reply = "Webpack is a module bundler used to combine JavaScript files, CSS, images, and other assets into optimized bundles. It analyzes project dependencies and creates files that browsers can efficiently load. Webpack provides features like code splitting, loaders, and plugins. Traditional React projects like Create React App use Webpack internally. Modern tools like Vite provide faster alternatives.";

}

else if(message.toLowerCase().includes("eslint")){

reply = "ESLint is a tool used to identify and fix problems in JavaScript and React code. It checks code quality, coding standards, and potential errors before running the application. ESLint improves consistency across development teams. It can be customized using configuration files. Many professional React projects use ESLint for maintaining clean code.";

}

else if(message.toLowerCase().includes("prettier")){

reply = "Prettier is a code formatting tool that automatically formats JavaScript, JSX, CSS, and other files according to defined rules. It improves code readability and maintains consistent formatting across projects. Prettier works well with ESLint to maintain code quality. It saves developers time by automatically organizing code. Many teams use Prettier in professional projects.";

}

else if(message.toLowerCase().includes("environment variables in react")){

reply = "Environment variables are configuration values stored outside the source code of a React application. They are used for storing sensitive or changeable information like API URLs, keys, and configuration settings. React applications commonly use .env files to manage these values. Environment variables improve security and make deployment easier. They allow different configurations for development and production.";

}

else if(message.toLowerCase().includes("env file")){

reply = ".env file is used to store environment-specific configuration values in React applications. It can contain API endpoints, database URLs, and application settings. These values are accessed using environment variable syntax provided by the build tool. Sensitive information should not be exposed in frontend applications. Proper environment management improves project security and flexibility.";

}

else if(message.toLowerCase().includes("deploy react application")){

reply = "Deploying a React application means making the application available online for users. Before deployment, developers create a production build using commands like npm run build. The generated files can be hosted on platforms like Vercel, Netlify, AWS, or GitHub Pages. Deployment requires proper environment configuration and optimization. A successful deployment makes the application accessible through a public URL.";

}

else if(message.toLowerCase().includes("react performance optimization")){

reply = "React performance optimization focuses on improving application speed and reducing unnecessary rendering. Techniques include using React.memo(), useMemo(), useCallback(), lazy loading, code splitting, and proper state management. Developers should avoid unnecessary state updates and optimize component structure. Performance tools like React DevTools help identify issues. Good optimization provides a faster and smoother user experience.";

}

else if(message.toLowerCase().includes("how to optimize react application")){

reply = "React applications can be optimized by reducing unnecessary re-renders and loading only required resources. Developers can use memoization techniques, lazy loading, code splitting, efficient state management, and image optimization. Keeping components small and reusable improves maintainability. Proper API handling and caching also improve performance. Optimization should focus on real performance problems.";

}

else if(message.toLowerCase().includes("react lifecycle")){

reply = "React lifecycle describes the different stages of a component from creation to removal. In Class Components, lifecycle methods include componentDidMount(), componentDidUpdate(), and componentWillUnmount(). Functional Components handle lifecycle behavior using Hooks like useEffect(). Lifecycle management is used for API calls, updates, and cleanup operations. Understanding lifecycle helps developers manage component behavior effectively.";

}

else if(message.toLowerCase().includes("componentdidmount")){

reply = "componentDidMount() is a lifecycle method used in Class Components that runs after a component is added to the DOM. It is commonly used for API calls, subscriptions, and initializing data. It runs only once during the component lifecycle. In Functional Components, useEffect() with an empty dependency array provides similar behavior. It helps perform tasks after rendering.";

}

else if(message.toLowerCase().includes("componentdidupdate")){

reply = "componentDidUpdate() is a lifecycle method in Class Components that runs after a component updates. It is used when developers need to perform actions after state or props changes. It receives previous props and previous state values. In Functional Components, useEffect() handles similar behavior. It is useful for responding to data changes.";

}

else if(message.toLowerCase().includes("componentwillunmount")){

reply = "componentWillUnmount() is a lifecycle method called before a Class Component is removed from the DOM. It is used for cleanup tasks such as removing event listeners, clearing timers, and canceling subscriptions. In Functional Components, the cleanup function inside useEffect() provides similar functionality. Proper cleanup prevents memory leaks. It improves application performance.";

}

else if(message.toLowerCase().includes("react interview tips")){

reply = "For React interviews, focus on understanding components, JSX, Props, State, Hooks, Routing, API integration, and performance optimization. Be ready to explain real-world examples and write small React programs. Understand differences between important concepts like Props vs State, Context API vs Redux, and CSR vs SSR. Practice creating forms, API calls, and reusable components. Strong fundamentals help answer advanced React questions confidently.";

}

else if(message.toLowerCase().includes("what is java")){

reply = "Java is a high-level, object-oriented programming language developed by Sun Microsystems in 1995. It is used for building web applications, mobile applications, desktop software, and enterprise systems. Java follows the principle of Write Once, Run Anywhere because programs run on JVM. It is secure, robust, portable, and widely used in software development.";

}

else if(message.toLowerCase().includes("who developed java")){

reply = "Java was developed by James Gosling and his team at Sun Microsystems in 1995. The initial project name was Oak, which was later changed to Java. The main purpose was to create a simple, secure, and platform-independent programming language. Currently, Java is maintained by Oracle Corporation.";

}

else if(message.toLowerCase().includes("why java is called a platform independent language")){

reply = "Java is called platform independent because Java source code is converted into bytecode by the compiler. This bytecode can run on any operating system that has JVM installed. JVM acts as a bridge between Java application and operating system. This concept is known as Write Once, Run Anywhere.";

}

else if(message.toLowerCase().includes("features of java")){

reply = "The main features of Java are platform independence, object-oriented programming, security, robustness, portability, multithreading, and automatic garbage collection. Java provides a rich API and strong memory management. It supports exception handling and high performance. These features make Java suitable for enterprise applications.";

}

else if(message.toLowerCase().includes("advantages of java")){

reply = "Java provides many advantages like platform independence, strong security, object-oriented structure, and a large developer community. It supports reusable code through OOP concepts. Java has powerful frameworks like Spring and Hibernate for enterprise development. It is widely used because of its reliability and scalability.";

}

else if(message.toLowerCase().includes("disadvantages of java")){

reply = "Java has some disadvantages such as slower performance compared to languages like C++ because of JVM execution. It consumes more memory due to automatic memory management. Java programs can also require more code compared to modern languages. However, its security and scalability make it highly popular.";

}

else if(message.toLowerCase().includes("what is jvm")){

reply = "JVM stands for Java Virtual Machine. It is a runtime environment that executes Java bytecode and converts it into machine-level instructions. JVM provides platform independence by allowing the same bytecode to run on different operating systems. It also manages memory and garbage collection.";

}

else if(message.toLowerCase().includes("what is jre")){

reply = "JRE stands for Java Runtime Environment. It provides the environment required to run Java applications. JRE contains JVM and Java libraries needed for execution. It does not contain development tools like compiler and debugger. Users who only want to run Java programs need JRE.";

}

else if(message.toLowerCase().includes("what is jdk")){

reply = "JDK stands for Java Development Kit. It is a complete package used for developing Java applications. JDK contains JRE, JVM, compiler, debugger, and other development tools. Developers use JDK to write, compile, and execute Java programs. It is required for Java application development.";

}

else if(message.toLowerCase().includes("difference between jdk jre and jvm")){

reply = "JVM is responsible for executing Java bytecode. JRE provides JVM along with required libraries to run Java applications. JDK contains JRE plus development tools like compiler and debugger. Developers use JDK, end users use JRE, and JVM performs the actual execution.";

}

else if(message.toLowerCase().includes("java architecture")){

reply = "Java architecture consists of Java source code, compiler, bytecode, JVM, and operating system. The compiler converts source code into bytecode. JVM executes bytecode and provides communication with the operating system. This architecture makes Java secure and platform independent.";

}

else if(message.toLowerCase().includes("what is bytecode")){

reply = "Bytecode is an intermediate code generated after compiling a Java program. It is stored in a .class file and executed by JVM. Bytecode is not dependent on any specific operating system. It is the main reason Java supports platform independence.";

}

else if(message.toLowerCase().includes("what is java compiler")){

reply = "Java compiler is a tool that converts Java source code into bytecode. The compiler command used is javac. After compilation, a .class file containing bytecode is created. JVM then executes this bytecode to run the Java program.";

}

else if(message.toLowerCase().includes("why java is called an object oriented programming language")){

reply = "Java is called an object-oriented programming language because it is based on classes and objects. It supports important OOP concepts like encapsulation, inheritance, polymorphism, and abstraction. OOP helps in creating reusable and maintainable code. Java uses objects to represent real-world entities.";

}

else if(message.toLowerCase().includes("main principles of oop")){

reply = "The main principles of Object-Oriented Programming are Encapsulation, Inheritance, Polymorphism, and Abstraction. Encapsulation provides data security by wrapping data and methods together. Inheritance allows code reuse between classes. Polymorphism provides multiple behaviors, and abstraction hides unnecessary implementation details.";
}
else if(message.toLowerCase().includes("what is a class in java")){

reply = "A class in Java is a blueprint or template used to create objects. It defines properties (variables) and behaviors (methods) of an object. A class does not occupy memory until an object is created. Classes help organize code and support object-oriented programming.";

}

else if(message.toLowerCase().includes("what is an object in java")){

reply = "An object is an instance of a class that represents a real-world entity. It contains state represented by variables and behavior represented by methods. Objects occupy memory when created. In Java, objects are used to access class members and perform operations.";

}

else if(message.toLowerCase().includes("difference between class and object")){

reply = "A class is a blueprint used to create objects, while an object is an actual instance of a class. Class defines properties and methods but does not consume memory until an object is created. Objects represent real-world entities and occupy memory. One class can create multiple objects.";

}

else if(message.toLowerCase().includes("how to create an object in java")){

reply = "An object in Java can be created using the new keyword. The new keyword allocates memory and calls the constructor of the class. Example: Student s = new Student(); Here Student is the class and s is the object. Objects allow access to class variables and methods.";

}

else if(message.toLowerCase().includes("what is a constructor")){

reply = "A constructor is a special method used to initialize objects in Java. It has the same name as the class and does not have a return type. Constructors are automatically called when an object is created. They are used to assign initial values to object variables.";

}

else if(message.toLowerCase().includes("why constructors are used in java")){

reply = "Constructors are used to initialize object data when an object is created. They help set default or user-defined values for instance variables. Constructors improve code readability and reduce repeated initialization code. They are automatically executed during object creation.";

}

else if(message.toLowerCase().includes("types of constructors in java")){

reply = "Java mainly has two types of constructors: Default Constructor and Parameterized Constructor. A default constructor initializes objects with default values. A parameterized constructor accepts arguments to initialize objects with specific values. Constructors can also be overloaded in Java.";

}

else if(message.toLowerCase().includes("what is a default constructor")){

reply = "A default constructor is a constructor that does not have any parameters. If a programmer does not create any constructor, Java automatically provides a default constructor. It initializes object variables with default values. It is mainly used for creating objects with initial default state.";

}

else if(message.toLowerCase().includes("what is a parameterized constructor")){

reply = "A parameterized constructor is a constructor that accepts parameters to initialize object variables with specific values. It allows developers to create objects with different data. It improves flexibility during object creation. Example: Student(String name) initializes a student object with a name.";

}

else if(message.toLowerCase().includes("difference between constructor and method")){

reply = "A constructor is used to initialize objects, while a method is used to perform operations or define behavior. Constructors have the same name as the class and do not have a return type. Methods can have any name and may return values. Constructors are called automatically, but methods are called explicitly.";

}

else if(message.toLowerCase().includes("can a constructor be inherited")){

reply = "No, constructors cannot be inherited in Java. Constructors belong only to their own class and are used to initialize objects of that class. However, a child class can call a parent class constructor using the super() keyword. This helps initialize inherited properties.";

}

else if(message.toLowerCase().includes("can a constructor be private")){

reply = "Yes, a constructor can be private in Java. Private constructors prevent object creation from outside the class. They are commonly used in Singleton design patterns and utility classes. A private constructor restricts direct instantiation of a class.";

}

else if(message.toLowerCase().includes("can we overload constructors")){

reply = "Yes, constructors can be overloaded in Java. Constructor overloading means creating multiple constructors with different numbers or types of parameters. It allows objects to be initialized in different ways. Java decides which constructor to call based on provided arguments.";

}

else if(message.toLowerCase().includes("what is constructor chaining")){

reply = "Constructor chaining is the process of calling one constructor from another constructor within the same class or parent class. It is achieved using this() and super() keywords. It helps reduce duplicate code during object initialization. It ensures proper initialization of objects.";

}

else if(message.toLowerCase().includes("what is this keyword in java")){

reply = "The this keyword in Java refers to the current object of a class. It is used to access current class variables, methods, and constructors. It helps differentiate instance variables from local variables with the same name. this() is also used for calling another constructor of the same class.";
}
else if(message.toLowerCase().includes("what is super keyword in java")){

reply = "The super keyword in Java refers to the immediate parent class object. It is used to access parent class variables, methods, and constructors. super() is used to call the parent class constructor. It helps achieve inheritance by allowing child classes to access parent class members.";

}

else if(message.toLowerCase().includes("difference between this and super keyword")){

reply = "The this keyword refers to the current class object, whereas the super keyword refers to the parent class object. this is used to access current class members and constructors. super is used to access parent class members and constructors. Both are mainly used to resolve naming conflicts and achieve better code organization.";

}

else if(message.toLowerCase().includes("what is static keyword in java")){

reply = "The static keyword in Java is used to create class-level members that belong to the class instead of individual objects. Static variables share common memory among all objects. Static methods can be called without creating an object. Static is commonly used for utility methods, constants, and shared data.";

}

else if(message.toLowerCase().includes("why main method is static in java")){

reply = "The main method is static because JVM calls it without creating an object of the class. Since execution starts from the main method, JVM needs direct access to it. Making it static saves memory and allows program execution to begin immediately. The standard main method syntax is public static void main(String args[]).";

}

else if(message.toLowerCase().includes("can we override static methods")){

reply = "No, static methods cannot be overridden in Java because they belong to the class, not objects. If a child class defines a static method with the same name, it is called method hiding, not overriding. Method overriding works only with instance methods. Static methods are resolved at compile time.";

}

else if(message.toLowerCase().includes("what is final keyword in java")){

reply = "The final keyword in Java is used to restrict modification. A final variable cannot be changed after initialization. A final method cannot be overridden by child classes. A final class cannot be inherited. It is mainly used for security and creating constant values.";

}

else if(message.toLowerCase().includes("difference between final finally and finalize")){

reply = "final is a keyword used to restrict variables, methods, and classes. finally is a block used in exception handling that always executes after try-catch. finalize() is a method called by garbage collector before destroying an object. They have different purposes in Java programming.";

}

else if(message.toLowerCase().includes("can we inherit a final class")){

reply = "No, a final class cannot be inherited in Java. The final keyword prevents other classes from extending it. This is used to provide security and prevent modification of class behavior. Examples of final classes include String class in Java.";

}

else if(message.toLowerCase().includes("can we override a final method")){

reply = "No, a final method cannot be overridden by a child class. The final keyword prevents modification of method implementation. It ensures that the original behavior of the method remains unchanged. Final methods are used when developers want to restrict overriding.";

}

else if(message.toLowerCase().includes("what are access modifiers in java")){

reply = "Access modifiers in Java control the visibility and accessibility of classes, variables, methods, and constructors. They provide security by restricting access to data and functionality. Java provides four access modifiers: public, private, protected, and default. They are an important part of encapsulation.";

}

else if(message.toLowerCase().includes("types of access modifiers in java")){

reply = "Java has four types of access modifiers: public, private, protected, and default. Public members can be accessed from anywhere. Private members are accessible only within the same class. Protected members are accessible within the same package and subclasses. Default members are accessible only within the same package.";

}

else if(message.toLowerCase().includes("difference between public private protected and default access modifiers")){

reply = "Public allows access from anywhere in the application. Private allows access only inside the same class. Protected allows access within the same package and through inheritance. Default access allows access only within the same package. These modifiers control data security and visibility.";

}

else if(message.toLowerCase().includes("what is default access modifier in java")){

reply = "Default access modifier is used when no access modifier is specified. Members with default access are accessible only within the same package. They cannot be accessed from outside the package. It provides package-level visibility.";

}

else if(message.toLowerCase().includes("what is public access modifier in java")){

reply = "Public is the most accessible access modifier in Java. Members declared as public can be accessed from any class and any package. It is commonly used for methods and classes that need global access. Public access provides maximum visibility.";
}

else if(message.toLowerCase().includes("what is encapsulation in java")){

reply = "Encapsulation is an OOP concept where data and methods are wrapped together inside a single unit called a class. It helps protect data by restricting direct access using access modifiers like private. Data is accessed through getter and setter methods. Encapsulation improves security, flexibility, and maintainability of code.";

}

else if(message.toLowerCase().includes("how java supports encapsulation")){

reply = "Java supports encapsulation by declaring class variables as private and providing public getter and setter methods to access them. This prevents direct modification of data from outside the class. It provides controlled access to object properties. Encapsulation improves data security and code organization.";

}

else if(message.toLowerCase().includes("what is inheritance in java")){

reply = "Inheritance is an OOP concept where one class acquires properties and behaviors of another class. The existing class is called parent class and the new class is called child class. It promotes code reusability and reduces duplicate code. Java uses the extends keyword to implement inheritance.";

}

else if(message.toLowerCase().includes("types of inheritance in java")){

reply = "The types of inheritance in Java are Single inheritance, Multilevel inheritance, Hierarchical inheritance, and Hybrid inheritance through interfaces. Java does not support multiple inheritance with classes to avoid ambiguity problems. Inheritance allows reuse of existing code. It is implemented using the extends keyword.";

}

else if(message.toLowerCase().includes("why java does not support multiple inheritance with classes")){

reply = "Java does not support multiple inheritance with classes because it can create ambiguity when multiple parent classes have methods with the same name. This problem is known as the Diamond Problem. To achieve multiple inheritance, Java uses interfaces. Interfaces provide a safer way to implement multiple behaviors.";

}

else if(message.toLowerCase().includes("what is single inheritance")){

reply = "Single inheritance is a type of inheritance where one child class inherits from one parent class. It is the simplest form of inheritance in Java. The child class can access properties and methods of the parent class. It improves code reuse and reduces duplication.";

}

else if(message.toLowerCase().includes("what is multilevel inheritance")){

reply = "Multilevel inheritance is a type of inheritance where a class inherits from another class, and another class inherits from it. It creates a chain of inheritance between multiple classes. For example, Class C inherits Class B and Class B inherits Class A. It allows gradual extension of functionality.";

}

else if(message.toLowerCase().includes("what is hierarchical inheritance")){

reply = "Hierarchical inheritance occurs when multiple child classes inherit from a single parent class. The parent class provides common functionality that can be reused by different child classes. It improves code organization and reusability. Java supports hierarchical inheritance using classes.";

}

else if(message.toLowerCase().includes("what is polymorphism in java")){

reply = "Polymorphism means the ability of an object to take multiple forms. In Java, it allows the same method name to perform different behaviors. It improves flexibility and code reusability. Java supports polymorphism through method overloading and method overriding.";

}

else if(message.toLowerCase().includes("types of polymorphism in java")){

reply = "Java supports two types of polymorphism: Compile-time polymorphism and Runtime polymorphism. Compile-time polymorphism is achieved through method overloading. Runtime polymorphism is achieved through method overriding. Both help create flexible and maintainable applications.";

}

else if(message.toLowerCase().includes("difference between compile-time and runtime polymorphism")){

reply = "Compile-time polymorphism is achieved through method overloading where method selection happens during compilation. Runtime polymorphism is achieved through method overriding where method selection happens during execution. Compile-time provides faster execution. Runtime provides dynamic method behavior.";

}

else if(message.toLowerCase().includes("what is method overloading")){

reply = "Method overloading is a feature where multiple methods have the same name but different parameters in the same class. It is an example of compile-time polymorphism. The difference can be in number, type, or order of parameters. It improves code readability by allowing similar operations with different inputs.";

}

else if(message.toLowerCase().includes("what is method overriding")){

reply = "Method overriding occurs when a child class provides its own implementation of a method already defined in the parent class. It is used to achieve runtime polymorphism. The method name and parameters must be the same. It allows child classes to provide specific behavior.";

}

else if(message.toLowerCase().includes("difference between method overloading and method overriding")){

reply = "Method overloading happens within the same class and uses different parameters, while method overriding happens between parent and child classes with the same method signature. Overloading provides compile-time polymorphism. Overriding provides runtime polymorphism. Both improve flexibility and code reusability.";

}

else if(message.toLowerCase().includes("advantages of inheritance")){

reply = "Inheritance provides code reusability by allowing child classes to use existing parent class features. It reduces code duplication and improves maintainability. It supports method overriding and runtime polymorphism. Inheritance helps create a hierarchical structure between classes.";
}

else if(message.toLowerCase().includes("what is abstraction in java")){

reply = "Abstraction is an OOP concept that hides internal implementation details and shows only essential information to the user. It focuses on what an object does instead of how it does it. Java achieves abstraction using abstract classes and interfaces. Abstraction improves security and reduces complexity.";

}

else if(message.toLowerCase().includes("how java achieves abstraction")){

reply = "Java achieves abstraction using abstract classes and interfaces. Abstract classes provide partial abstraction by allowing both abstract and non-abstract methods. Interfaces provide complete abstraction by defining a contract that classes must implement. Abstraction helps create flexible and maintainable applications.";

}

else if(message.toLowerCase().includes("what is abstract class")){

reply = "An abstract class is a class declared with the abstract keyword that cannot be instantiated directly. It can contain abstract methods as well as normal methods with implementation. Abstract classes are used when multiple classes share common functionality. Child classes must implement abstract methods.";

}

else if(message.toLowerCase().includes("what is abstract method")){

reply = "An abstract method is a method declared without a body using the abstract keyword. It only defines the method signature and the implementation is provided by child classes. Abstract methods are used to achieve abstraction. A class containing abstract methods must be declared as abstract.";

}

else if(message.toLowerCase().includes("can abstract class have constructor")){

reply = "Yes, an abstract class can have a constructor in Java. The constructor is used to initialize variables when a child class object is created. Although we cannot create an object of an abstract class directly, its constructor can be called using super() from a child class. Constructors help initialize inherited properties.";

}

else if(message.toLowerCase().includes("can we create object of abstract class")){

reply = "No, we cannot create an object directly of an abstract class because it may contain incomplete methods. However, we can create a reference of an abstract class pointing to a child class object. The child class must provide implementations for abstract methods.";

}

else if(message.toLowerCase().includes("what is interface in java")){

reply = "An interface in Java is a blueprint of a class that defines abstract methods and constants. It is used to achieve abstraction and multiple inheritance. Classes implement interfaces using the implements keyword. Interfaces define a contract that implementing classes must follow.";

}

else if(message.toLowerCase().includes("why interface is used in java")){

reply = "Interfaces are used to achieve complete abstraction and support multiple inheritance in Java. They provide a common contract that different classes can implement. Interfaces improve flexibility and loose coupling between components. They are widely used in frameworks and enterprise applications.";

}

else if(message.toLowerCase().includes("difference between abstract class and interface")){

reply = "An abstract class can contain both abstract and non-abstract methods, while an interface mainly defines method contracts. A class can extend only one abstract class but can implement multiple interfaces. Abstract classes are used for shared functionality, while interfaces are used for defining common behavior. Both help achieve abstraction.";

}

else if(message.toLowerCase().includes("can interface have methods with implementation")){

reply = "Yes, interfaces can have methods with implementation from Java 8 onwards. These are called default methods and static methods. Default methods allow adding new functionality without breaking existing implementations. Static methods belong to the interface itself and cannot be overridden.";

}

else if(message.toLowerCase().includes("what are default and static methods in interface")){

reply = "Default methods are interface methods with implementation that can be inherited and overridden by implementing classes. Static methods belong only to the interface and are called using the interface name. Both were introduced in Java 8 to improve interface flexibility. They help maintain backward compatibility.";

}

else if(message.toLowerCase().includes("what is functional interface")){

reply = "A functional interface is an interface that contains exactly one abstract method. It can have multiple default and static methods. Functional interfaces are mainly used with Lambda expressions in Java 8. Examples include Runnable, Comparator, and Predicate.";

}

else if(message.toLowerCase().includes("what is package in java")){

reply = "A package in Java is a collection of related classes, interfaces, and sub-packages. Packages are used to organize code and avoid naming conflicts. They provide access protection and improve code maintainability. Java provides built-in packages as well as user-defined packages.";

}

else if(message.toLowerCase().includes("why packages are used in java")){

reply = "Packages are used to organize Java classes into logical groups. They help prevent class name conflicts and provide access control. Packages make code easier to maintain, reuse, and manage in large applications. Java frameworks also use packages for better structure.";

}

else if(message.toLowerCase().includes("types of packages in java")){

reply = "Java packages are mainly of two types: Built-in packages and User-defined packages. Built-in packages are provided by Java API, such as java.lang, java.util, and java.io. User-defined packages are created by developers to organize their own classes and interfaces. Packages improve code structure and reusability.";

}

else if(message.toLowerCase().includes("difference between import and package")){

reply = "Package is used to create and organize classes into groups, while import is used to access classes from another package. The package statement is written at the beginning of a Java file. The import statement allows using classes without writing their complete package name. Both help manage code organization.";

}

else if(message.toLowerCase().includes("what is java api")){

reply = "Java API is a collection of predefined classes, interfaces, and methods provided by Java for developers. It contains libraries for tasks like collections, input-output operations, networking, database connectivity, and more. Java API reduces development time by providing ready-made functionality. Developers can use these classes through packages.";

}

else if(message.toLowerCase().includes("what are data types in java")){

reply = "Data types in Java define the type of data that a variable can store. They specify memory size and allowed operations on data. Java data types are divided into primitive and non-primitive types. Examples include int, float, char, boolean, String, and arrays.";

}

else if(message.toLowerCase().includes("types of data types in java")){

reply = "Java data types are divided into two categories: Primitive data types and Non-primitive data types. Primitive types include byte, short, int, long, float, double, char, and boolean. Non-primitive types include String, Arrays, Classes, and Interfaces. Primitive types store actual values, while non-primitive types store references.";

}

else if(message.toLowerCase().includes("difference between primitive and non primitive data types")){

reply = "Primitive data types are predefined by Java and store actual values directly in memory. Non-primitive data types are created by programmers and store references to objects. Primitive types have fixed sizes, while non-primitive sizes can vary. Examples of primitive types are int and char, while String and Arrays are non-primitive.";

}

else if(message.toLowerCase().includes("what are wrapper classes in java")){

reply = "Wrapper classes in Java convert primitive data types into objects. Each primitive type has a corresponding wrapper class like Integer for int and Double for double. Wrapper classes are required when working with collections because collections store objects only. They provide useful utility methods for conversion and manipulation.";

}

else if(message.toLowerCase().includes("what is autoboxing in java")){

reply = "Autoboxing is the automatic conversion of a primitive data type into its corresponding wrapper class object. For example, converting int into Integer automatically is called autoboxing. It was introduced in Java 5 to simplify coding. It allows primitive values to work with object-based collections.";

}

else if(message.toLowerCase().includes("what is unboxing in java")){

reply = "Unboxing is the automatic conversion of a wrapper class object into its corresponding primitive data type. For example, converting an Integer object into int is called unboxing. Java automatically performs this conversion when required. It simplifies working between primitive values and objects.";

}

else if(message.toLowerCase().includes("what are variables in java")){

reply = "Variables in Java are containers used to store data values during program execution. Every variable has a data type, name, and value. Variables allow programs to store and manipulate information. Java variables are mainly classified as local, instance, and static variables.";

}

else if(message.toLowerCase().includes("types of variables in java")){

reply = "Java has three types of variables: Local variables, Instance variables, and Static variables. Local variables are declared inside methods and exist only during method execution. Instance variables belong to objects. Static variables belong to the class and are shared among all objects.";

}

else if(message.toLowerCase().includes("difference between local instance and static variables")){

reply = "Local variables are declared inside methods and have method-level scope. Instance variables belong to objects and each object has its own copy. Static variables belong to the class and are shared among all objects. Their memory allocation and scope are different.";

}

else if(message.toLowerCase().includes("what is scope of variable")){

reply = "Scope of a variable defines the area where that variable can be accessed in a program. Local variables have scope inside the method or block where they are declared. Instance variables are accessible through objects. Static variables are accessible using the class name.";

}

else if(message.toLowerCase().includes("what are operators in java")){

reply = "Operators in Java are symbols used to perform operations on variables and values. They are used for arithmetic calculations, comparisons, logical operations, and assignments. Java provides different types of operators like arithmetic, relational, logical, bitwise, assignment, and unary operators.";

}

else if(message.toLowerCase().includes("types of operators in java")){

reply = "Java provides different types of operators such as Arithmetic operators, Relational operators, Logical operators, Assignment operators, Unary operators, Bitwise operators, and Ternary operators. Arithmetic operators perform calculations, relational operators compare values, and logical operators combine conditions. Operators help perform different operations on data.";

}

else if(message.toLowerCase().includes("difference between == and equals method")){

reply = "The == operator compares the memory references of objects, while the equals() method compares the actual content of objects. For primitive data types, == compares values directly. For String and other objects, equals() is generally used to compare data. Developers override equals() method to define custom comparison logic.";

}

else if(message.toLowerCase().includes("difference between & and && operators")){

reply = "The & operator is a bitwise and logical AND operator that evaluates both conditions always. The && operator is a short-circuit logical AND operator that evaluates the second condition only if the first condition is true. && is commonly used in conditional statements because it improves performance. Both are used for logical operations.";

}

else if(message.toLowerCase().includes("what are control statements in java")){

reply = "Control statements in Java are used to control the flow of program execution. They allow developers to make decisions, repeat tasks, and change execution order. Java provides decision-making statements, looping statements, and branching statements. They help create dynamic and logical programs.";

}

else if(message.toLowerCase().includes("types of conditional statements in java")){

reply = "Java provides conditional statements like if, if-else, else-if ladder, and switch statements. These statements execute different blocks of code based on conditions. They help programs make decisions dynamically. Conditional statements are commonly used in business logic and validations.";

}

else if(message.toLowerCase().includes("difference between if else and switch")){

reply = "if-else is used when conditions involve ranges, complex expressions, or multiple logical operations. Switch is used when comparing a single variable against multiple fixed values. Switch provides cleaner code for multiple choices. Both are decision-making statements in Java.";

}

else if(message.toLowerCase().includes("what are loops in java")){

reply = "Loops in Java are used to execute a block of code repeatedly until a condition becomes false. They reduce code duplication and improve efficiency. Java provides for loop, while loop, and do-while loop. Loops are commonly used for processing collections and repeated tasks.";

}

else if(message.toLowerCase().includes("difference between while and do while loop")){

reply = "The while loop checks the condition before executing the loop body, while the do-while loop executes the body at least once before checking the condition. While is called an entry-controlled loop, whereas do-while is an exit-controlled loop. Both are used for repeated execution based on conditions.";

}

else if(message.toLowerCase().includes("difference between for loop and enhanced for loop")){

reply = "Traditional for loop provides control over initialization, condition, and increment, making it suitable when indexes are required. Enhanced for loop or for-each loop is used to iterate through arrays and collections easily. Enhanced for loop reduces code complexity. However, it does not provide direct index access.";

}

else if(message.toLowerCase().includes("what is string in java")){

reply = "String in Java is a sequence of characters used to store text values. String is represented by the String class in java.lang package. Strings are objects in Java and provide many built-in methods for manipulation. Java provides special memory management for Strings using String Pool.";

}

else if(message.toLowerCase().includes("why string is immutable in java")){

reply = "String is immutable in Java because its value cannot be changed after creation. Any modification creates a new String object instead of changing the existing one. Immutability improves security, performance, and memory optimization. It also makes String safe for multithreading.";

}

else if(message.toLowerCase().includes("difference between string stringbuilder and stringbuffer")){

reply = "String is immutable, meaning its value cannot be changed after creation. StringBuilder is mutable and provides faster modification but is not thread-safe. StringBuffer is also mutable but synchronized, making it thread-safe. StringBuilder is preferred for single-threaded applications, while StringBuffer is used in multithreaded environments.";

}

else if(message.toLowerCase().includes("what is string pool in java")){

reply = "String Pool is a special memory area in Java Heap where String literals are stored and reused. When a new String literal is created, Java checks the pool and reuses existing objects if available. This saves memory and improves performance. String Pool is managed by JVM.";

}

else if(message.toLowerCase().includes("difference between equals and == for string")){

reply = "For Strings, == compares whether two references point to the same memory location, while equals() compares the actual content of Strings. Two different String objects can have the same value but different references. Therefore, equals() is preferred for comparing String values. == is mainly used for reference comparison.";

}
else if(message.toLowerCase().includes("what is exception handling in java")){

reply = "Exception handling is a mechanism in Java used to handle runtime errors and maintain normal program execution. It prevents programs from terminating unexpectedly. Java provides keywords like try, catch, finally, throw, and throws for handling exceptions. Proper exception handling improves application reliability.";

}

else if(message.toLowerCase().includes("why exception handling is required")){

reply = "Exception handling is required to manage runtime errors and prevent application crashes. It allows developers to provide alternative solutions when errors occur. It improves program stability and user experience. Applications like banking and e-commerce systems heavily depend on proper exception handling.";

}

else if(message.toLowerCase().includes("types of exceptions in java")){

reply = "Java exceptions are mainly divided into two types: Checked Exceptions and Unchecked Exceptions. Checked exceptions are checked during compile time, while unchecked exceptions occur during runtime. Java also has errors that represent serious system problems. Exception handling helps manage these situations.";

}

else if(message.toLowerCase().includes("difference between checked and unchecked exceptions")){

reply = "Checked exceptions are checked by the compiler during compilation and must be handled using try-catch or throws. Unchecked exceptions occur during runtime and are subclasses of RuntimeException. Checked exceptions usually represent recoverable problems, while unchecked exceptions indicate programming mistakes.";

}

else if(message.toLowerCase().includes("difference between error and exception")){

reply = "Errors represent serious problems that usually cannot be handled by applications, such as OutOfMemoryError. Exceptions are problems that can be handled using exception handling mechanisms. Errors are generally caused by system failures, while exceptions occur due to application logic issues. Both are subclasses of Throwable.";

}

else if(message.toLowerCase().includes("what is try catch block")){

reply = "try-catch block is used to handle exceptions in Java. The code that may cause an exception is placed inside the try block. If an exception occurs, the catch block handles it and prevents program termination. It allows developers to provide meaningful error messages.";

}

else if(message.toLowerCase().includes("what is finally block")){

reply = "The finally block is used to execute important cleanup code after try-catch execution. It always executes whether an exception occurs or not, except in special cases like JVM termination. It is commonly used for closing database connections, files, and resources. Finally ensures proper resource management.";

}

else if(message.toLowerCase().includes("what is throw keyword")){

reply = "The throw keyword in Java is used to manually create and throw an exception. It is mainly used when developers want to define custom error conditions. Throw is followed by an exception object. Example: throw new Exception();";

}

else if(message.toLowerCase().includes("what is throws keyword")){

reply = "The throws keyword is used in a method declaration to specify exceptions that a method can throw. It informs the caller that the method may produce certain exceptions. The caller must handle these exceptions using try-catch or further throws declaration. It is mainly used for checked exceptions.";

}

else if(message.toLowerCase().includes("difference between throw and throws")){

reply = "throw is used to explicitly throw an exception from inside a method, while throws is used to declare possible exceptions in a method signature. throw is followed by an exception object. throws is followed by exception class names. Both are used for exception management.";

}

else if(message.toLowerCase().includes("can we have multiple catch blocks")){

reply = "Yes, Java allows multiple catch blocks for handling different types of exceptions separately. Each catch block handles a specific exception type. The JVM executes the first matching catch block. Multiple catch blocks improve error handling flexibility.";

}

else if(message.toLowerCase().includes("what is custom exception")){

reply = "A custom exception is a user-defined exception created by extending the Exception or RuntimeException class. Developers create custom exceptions for application-specific error handling. They improve code readability and provide meaningful error messages. Custom exceptions are commonly used in enterprise applications.";

}

else if(message.toLowerCase().includes("difference between final and finally")){

reply = "final is a keyword used to restrict variables, methods, and classes from modification. finally is a block used in exception handling that executes after try-catch. final is related to restriction, while finally is related to cleanup operations. They serve different purposes in Java.";

}

else if(message.toLowerCase().includes("what is nested try block")){

reply = "A nested try block is a try block placed inside another try block. It is used when different parts of code require separate exception handling. Inner try handles specific exceptions, while outer try handles broader exceptions. It helps organize complex error handling logic.";

}

else if(message.toLowerCase().includes("what happens if exception is not handled")){

reply = "If an exception is not handled, the program terminates abnormally and JVM displays an error message with stack trace. Important resources may not be released properly. Exception handling prevents unexpected application crashes. It allows programs to continue execution safely.";
}

else if(message.toLowerCase().includes("what is garbage collection in java")){

reply = "Garbage Collection is an automatic memory management process in Java. It removes unused objects from heap memory and frees space for new objects. JVM automatically runs the garbage collector when required. Developers do not need to manually release memory like in languages such as C++.";

}

else if(message.toLowerCase().includes("how garbage collector works in java")){

reply = "Garbage Collector identifies objects that are no longer reachable by the program and removes them from heap memory. JVM automatically manages this process in the background. It helps prevent memory leaks and improves application performance. Developers can request garbage collection using System.gc(), but JVM decides when to execute it.";

}

else if(message.toLowerCase().includes("what is memory management in java")){

reply = "Memory management in Java is the process of allocating and releasing memory during program execution. JVM manages memory automatically using areas like Heap, Stack, Method Area, and Garbage Collector. It reduces manual memory management errors. Efficient memory management improves application performance.";

}

else if(message.toLowerCase().includes("difference between stack and heap memory")){

reply = "Stack memory stores local variables, method calls, and references with short lifetime. Heap memory stores objects and instance variables created during program execution. Stack memory is managed automatically when methods complete, while heap memory is managed by Garbage Collector. Heap is larger compared to stack memory.";

}

else if(message.toLowerCase().includes("what are jvm memory areas")){

reply = "JVM memory is divided into different areas such as Heap, Stack, Method Area, PC Register, and Native Method Stack. Heap stores objects, Stack stores method execution data, and Method Area stores class information. These memory areas help JVM efficiently execute Java programs. JVM manages these areas automatically.";

}

else if(message.toLowerCase().includes("what is multithreading in java")){

reply = "Multithreading is a feature of Java that allows multiple threads to execute simultaneously within a program. It improves performance by performing multiple tasks at the same time. Multithreading is commonly used in applications like games, web servers, and background tasks. Java provides Thread class and Runnable interface to create threads.";

}

else if(message.toLowerCase().includes("what is thread in java")){

reply = "A thread is a lightweight unit of execution inside a process. It allows a program to perform multiple tasks concurrently. Each thread has its own execution path but shares process resources. Threads improve application responsiveness and performance.";

}

else if(message.toLowerCase().includes("life cycle of thread in java")){

reply = "A thread in Java passes through different states: New, Runnable, Running, Waiting, Blocked, and Terminated. New state occurs when a thread is created. Runnable state means the thread is ready for execution. After completion, the thread enters the Terminated state.";

}

else if(message.toLowerCase().includes("how to create a thread in java")){

reply = "Threads in Java can be created in two ways: by extending the Thread class or implementing the Runnable interface. After creating a thread, the start() method is called to begin execution. The JVM internally calls the run() method. Runnable is preferred because Java supports single inheritance.";

}

else if(message.toLowerCase().includes("difference between thread class and runnable interface")){

reply = "Thread class allows creating a thread by extending the Thread class, while Runnable creates a thread by implementing the Runnable interface. Runnable is preferred because it allows a class to extend another class. Thread class provides built-in thread methods. Both approaches are used for multithreading.";

}

else if(message.toLowerCase().includes("what is synchronization in java")){

reply = "Synchronization is a mechanism that controls access to shared resources by multiple threads. It prevents data inconsistency and race conditions. Only one thread can execute synchronized code at a time. Synchronization is implemented using synchronized methods or blocks.";

}

else if(message.toLowerCase().includes("why synchronization is required in java")){

reply = "Synchronization is required when multiple threads access shared data simultaneously. Without synchronization, threads may produce incorrect results due to race conditions. It ensures data consistency and thread safety. It is commonly used in banking, transaction, and shared resource applications.";

}

else if(message.toLowerCase().includes("what is deadlock in java")){

reply = "Deadlock is a situation where two or more threads wait for each other indefinitely and cannot continue execution. It usually occurs when multiple threads hold resources and wait for other resources. Deadlock reduces application performance and may freeze programs. Proper resource management helps prevent deadlocks.";

}

else if(message.toLowerCase().includes("how to avoid deadlock in java")){

reply = "Deadlock can be avoided by acquiring resources in a fixed order, avoiding unnecessary locks, and reducing synchronized blocks. Developers should carefully manage thread dependencies. Using timeout mechanisms can also help prevent deadlocks. Proper thread design improves application stability.";

}

else if(message.toLowerCase().includes("difference between process and thread")){

reply = "A process is an independent program running in memory, while a thread is a smaller execution unit inside a process. Processes have separate memory spaces, whereas threads share memory of the same process. Threads are lightweight and faster to create. Multiple threads can exist inside a single process.";
}

else if(message.toLowerCase().includes("what is collection framework in java")){

reply = "Collection Framework in Java is a set of classes and interfaces used to store and manipulate groups of objects. It provides ready-made data structures like List, Set, and Map. Collections help developers perform operations like searching, sorting, and storing data efficiently. It is available in java.util package.";

}

else if(message.toLowerCase().includes("why collection framework is used")){

reply = "Collection Framework is used to store, manage, and process multiple objects efficiently. It reduces programming effort by providing reusable data structures and algorithms. It provides dynamic memory allocation compared to arrays. Collections improve code flexibility and performance.";

}

else if(message.toLowerCase().includes("difference between collection and collections")){

reply = "Collection is an interface that represents a group of objects and is the root interface of the collection hierarchy. Collections is a utility class that provides static methods for operations like sorting and searching. Collection is part of the framework structure, while Collections provides helper methods.";

}

else if(message.toLowerCase().includes("types of collections in java")){

reply = "The main types of collections in Java are List, Set, and Map. List allows duplicate elements and maintains insertion order. Set does not allow duplicates. Map stores data in key-value pairs. These collections provide different ways to manage data based on requirements.";

}

else if(message.toLowerCase().includes("difference between list set and map")){

reply = "List stores ordered elements and allows duplicates. Set stores unique elements and does not allow duplicates. Map stores data in key-value pairs where keys must be unique. List and Set are part of Collection interface, while Map is a separate interface.";

}

else if(message.toLowerCase().includes("what is arraylist in java")){

reply = "ArrayList is a resizable array implementation of the List interface in Java. It allows duplicate elements and maintains insertion order. ArrayList provides fast random access because it uses an index-based structure. It is commonly used when frequent data retrieval operations are required.";

}

else if(message.toLowerCase().includes("what is linkedlist in java")){

reply = "LinkedList is a data structure that stores elements using nodes connected through links. It implements both List and Deque interfaces. LinkedList provides faster insertion and deletion compared to ArrayList. It is useful when frequent modifications are required.";

}

else if(message.toLowerCase().includes("difference between arraylist and linkedlist")){

reply = "ArrayList internally uses a dynamic array, while LinkedList uses a doubly linked list structure. ArrayList provides faster searching and accessing elements. LinkedList provides faster insertion and deletion operations. The choice depends on application requirements.";

}

else if(message.toLowerCase().includes("what is hashset in java")){

reply = "HashSet is a collection class that stores unique elements and does not allow duplicate values. It uses hashing internally for storing data. HashSet does not maintain insertion order. It provides fast performance for searching and checking elements.";

}

else if(message.toLowerCase().includes("what is treeset in java")){

reply = "TreeSet is a collection class that stores unique elements in sorted order. It implements the NavigableSet interface and uses a tree data structure internally. TreeSet provides automatic sorting of elements. It is useful when sorted unique data is required.";

}

else if(message.toLowerCase().includes("what is hashmap in java")){

reply = "HashMap is a collection class that stores data in key-value pairs. It allows one null key and multiple null values. HashMap provides fast data retrieval using hashing. It does not maintain insertion order. It is widely used for storing and accessing data efficiently.";

}

else if(message.toLowerCase().includes("how hashmap works internally")){

reply = "HashMap internally uses hashing to store key-value pairs in buckets. When a key is added, its hashCode() is calculated to find the bucket location. If multiple keys have the same hash value, collision handling is performed using linked lists or trees. During retrieval, hashCode() and equals() methods are used to find the correct value.";

}

else if(message.toLowerCase().includes("difference between hashmap and hashtable")){

reply = "HashMap is not synchronized, while Hashtable is synchronized and thread-safe. HashMap allows one null key and multiple null values, whereas Hashtable does not allow null keys or values. HashMap provides better performance due to lack of synchronization. Hashtable is considered a legacy class.";

}

else if(message.toLowerCase().includes("what is treeset vs hashset")){

reply = "HashSet stores unique elements without maintaining any order, while TreeSet stores unique elements in sorted order. HashSet provides faster performance because it uses hashing. TreeSet uses a tree structure and is slower compared to HashSet. TreeSet is preferred when sorted data is required.";
}

else if(message.toLowerCase().includes("what are generics in java")){

reply = "Generics in Java allow classes, interfaces, and methods to work with different types of objects while providing type safety. They help detect errors during compile time instead of runtime. Generics reduce the need for type casting. Collections like ArrayList<Integer> use generics.";

}

else if(message.toLowerCase().includes("why generics are used in java")){

reply = "Generics are used to provide type safety and improve code reusability. They prevent ClassCastException by checking data types during compilation. Generics make code cleaner because explicit type casting is not required. They are widely used in the Java Collection Framework.";

}

else if(message.toLowerCase().includes("what are wrapper classes")){

reply = "Wrapper classes in Java convert primitive data types into objects. Java provides wrapper classes like Integer, Float, Double, Character, and Boolean. They are useful when objects are required instead of primitive values. Collections use wrapper classes because they store objects only.";

}

else if(message.toLowerCase().includes("what are java 8 features")){

reply = "Java 8 introduced many important features such as Lambda Expressions, Stream API, Functional Interfaces, Default Methods, Static Methods in Interfaces, and Optional Class. These features support functional programming. Java 8 improved code readability and performance. It is widely used in modern Java development.";

}

else if(message.toLowerCase().includes("what is lambda expression in java")){

reply = "Lambda Expression is a feature introduced in Java 8 that provides a shorter way to write anonymous functions. It is mainly used with functional interfaces. Lambda expressions reduce boilerplate code and improve readability. They are commonly used with Stream API.";

}

else if(message.toLowerCase().includes("what is functional interface in java")){

reply = "A functional interface is an interface that contains exactly one abstract method. It can contain multiple default and static methods. Functional interfaces are used with Lambda expressions in Java 8. Examples include Runnable, Comparator, and Predicate.";

}

else if(message.toLowerCase().includes("what is stream api in java")){

reply = "Stream API is a Java 8 feature used to process collections of objects in a functional programming style. It allows operations like filtering, mapping, sorting, and reducing data. Streams do not store data but process data from collections. They make code shorter and more readable.";

}

else if(message.toLowerCase().includes("difference between collection and stream")){

reply = "Collection is used to store and manage data, while Stream is used to process data from collections. Collections store elements in memory, whereas streams perform operations without storing data. Streams support functional programming and lazy execution. A collection can create multiple streams.";

}

else if(message.toLowerCase().includes("what is optional class in java")){

reply = "Optional is a container class introduced in Java 8 to handle null values safely. It helps avoid NullPointerException by providing methods to check and manage values. Optional improves code readability and makes null handling easier. It is commonly used in modern Java applications.";

}

else if(message.toLowerCase().includes("what is jdbc in java")){

reply = "JDBC stands for Java Database Connectivity. It is an API used to connect Java applications with databases like MySQL, Oracle, and SQL Server. JDBC provides classes and interfaces to execute SQL queries. It allows Java programs to perform database operations like insert, update, delete, and select.";

}

else if(message.toLowerCase().includes("how jdbc works")){

reply = "JDBC works by establishing a connection between a Java application and a database. The application uses JDBC API, DriverManager, and JDBC drivers to communicate with the database. SQL queries are executed through Statement or PreparedStatement objects. Results are retrieved using ResultSet.";

}

else if(message.toLowerCase().includes("types of jdbc drivers")){

reply = "JDBC drivers are used to connect Java applications with databases. There are four types: Type 1 JDBC-ODBC Bridge Driver, Type 2 Native API Driver, Type 3 Network Protocol Driver, and Type 4 Thin Driver. Type 4 driver is most commonly used because it is fully written in Java and provides better performance.";

}

else if(message.toLowerCase().includes("steps to connect java application with database")){

reply = "The steps to connect Java application with database are: Load JDBC driver, create database connection, create Statement or PreparedStatement, execute SQL queries, process results using ResultSet, and close the connection. These steps allow Java applications to communicate with databases efficiently.";

}

else if(message.toLowerCase().includes("what is preparedstatement in jdbc")){

reply = "PreparedStatement is an interface in JDBC used to execute precompiled SQL queries. It improves performance and provides protection against SQL injection attacks. It allows passing parameters dynamically using placeholders. PreparedStatement is preferred over Statement for secure database operations.";

}

else if(message.toLowerCase().includes("difference between statement and preparedstatement")){

reply = "Statement executes normal SQL queries directly, while PreparedStatement executes precompiled parameterized queries. PreparedStatement provides better performance and prevents SQL injection. Statement is suitable for simple queries, while PreparedStatement is preferred for dynamic and secure database operations.";
}

else if(message.toLowerCase().includes("what is serialization in java")){

reply = "Serialization is the process of converting an object into a byte stream so that it can be stored or transferred easily. In Java, serialization is achieved by implementing the Serializable interface. It is commonly used for saving object states, file storage, and network communication. Serialized objects can be recreated later using deserialization.";

}

else if(message.toLowerCase().includes("what is deserialization in java")){

reply = "Deserialization is the process of converting a byte stream back into a Java object. It restores the original state of an object that was previously serialized. Java uses ObjectInputStream for deserialization. It is commonly used when retrieving stored objects from files or networks.";

}

else if(message.toLowerCase().includes("what is transient keyword in java")){

reply = "The transient keyword in Java is used to prevent a variable from being serialized. When an object is serialized, transient variables are ignored and their values are not stored. After deserialization, transient variables get default values. It is mainly used for sensitive data like passwords.";

}

else if(message.toLowerCase().includes("what is serialversionuid in java")){

reply = "serialVersionUID is a unique identifier used during serialization and deserialization to verify that the sender and receiver classes are compatible. It helps maintain version control of serialized objects. If the class structure changes, JVM checks serialVersionUID before deserialization. It prevents InvalidClassException.";

}

else if(message.toLowerCase().includes("difference between java and c++")){

reply = "Java and C++ are both object-oriented programming languages, but Java is platform independent while C++ is platform dependent. Java does not support pointers directly and provides automatic garbage collection. C++ provides more control over memory management. Java is widely used for enterprise and web applications.";

}

else if(message.toLowerCase().includes("difference between java and python")){

reply = "Java is a statically typed, compiled language, while Python is dynamically typed and interpreted. Java generally provides better performance, while Python offers simpler syntax and faster development. Java is commonly used for enterprise applications, while Python is popular in AI, data science, and scripting.";

}

else if(message.toLowerCase().includes("why java is popular for enterprise applications")){

reply = "Java is popular for enterprise applications because it provides security, scalability, reliability, and strong performance. Frameworks like Spring, Hibernate, and Java EE help developers build large-scale applications. Java supports multithreading and distributed computing. Many banking, e-commerce, and business systems use Java.";

}

else if(message.toLowerCase().includes("real world applications of java")){

reply = "Java is used in many real-world applications such as banking systems, e-commerce platforms, Android applications, enterprise software, cloud applications, and web servers. Companies use Java because of its security and scalability. Popular technologies like Spring Boot and Hibernate are built on Java.";

}

else if(message.toLowerCase().includes("what is java ee")){

reply = "Java EE (Enterprise Edition) is a platform used for developing large-scale enterprise applications. It provides APIs and technologies for web applications, transactions, security, and distributed systems. Java EE includes technologies like Servlets, JSP, and EJB. Modern enterprise development often uses Spring Boot as an alternative.";

}

else if(message.toLowerCase().includes("what are servlets in java")){

reply = "Servlets are Java programs that run on a server and handle client requests and responses. They are mainly used for developing dynamic web applications. Servlets communicate with databases and generate dynamic content. They are an important part of Java web development.";

}

else if(message.toLowerCase().includes("what is jsp in java")){

reply = "JSP stands for Java Server Pages. It is a technology used to create dynamic web pages using Java. JSP allows embedding Java code inside HTML pages. It simplifies web development by separating presentation and business logic.";

}

else if(message.toLowerCase().includes("what is spring framework in java")){

reply = "Spring Framework is a popular Java framework used for developing enterprise applications. It provides features like Dependency Injection, Inversion of Control, MVC architecture, and transaction management. Spring simplifies application development and improves code maintainability. Spring Boot is widely used for creating modern Java applications.";

}

else if(message.toLowerCase().includes("what is dependency injection in java")){

reply = "Dependency Injection is a design pattern where objects receive their dependencies from an external source instead of creating them internally. It reduces tight coupling between classes. Spring Framework uses Dependency Injection to manage objects efficiently. It improves testing and maintainability of applications.";

}

else if(message.toLowerCase().includes("what is mvc architecture")){

reply = "MVC stands for Model View Controller. It is a design pattern used to separate application logic into three parts: Model handles data, View handles user interface, and Controller manages communication between Model and View. MVC improves code organization and maintainability. It is commonly used in web applications.";

}

else if(message.toLowerCase().includes("why java is secure")){

reply = "Java is secure because it provides features like bytecode verification, strong memory management, no direct pointer access, and automatic garbage collection. JVM provides a secure runtime environment. Java also supports exception handling and access modifiers. These features reduce security risks in applications.";

}


  // ================================


    botMsg.innerHTML = `
🤖 ${reply}
`;


    chatBox.appendChild(botMsg);
function speakReply(text){

  // STOP PREVIOUS VOICE
  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = "en-US";
  speech.rate = 1;
  speech.pitch = 1.2;

  const voices = window.speechSynthesis.getVoices();

  const femaleVoice = voices.find(
    voice =>
      voice.name.includes("Female") ||
      voice.name.includes("Google US English") ||
      voice.name.includes("Samantha") ||
      voice.name.includes("Zira")
  );

  if(femaleVoice){
    speech.voice = femaleVoice;
  }

  window.speechSynthesis.speak(speech);
}

    speakReply(reply);
    // Auto Scroll

    chatBox.scrollTop = chatBox.scrollHeight;

  },1500);

}

/* DARK MODE */

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

});


// NEW CHAT FUNCTION

const newChatBtn = document.querySelector(".new-chat");

newChatBtn.addEventListener("click", () => {

  // Clear Chat Box

  chatBox.innerHTML = "";

  // Add Welcome Message Again

  const welcomeMsg = document.createElement("div");

  welcomeMsg.classList.add("message","bot");

  welcomeMsg.innerHTML = "🤖 Hello 👋 How can I help you?";

  chatBox.appendChild(welcomeMsg);

});

// SIDEBAR QUESTIONS CLICK

const questions = document.querySelectorAll(".chat-history li");

questions.forEach((item) => {

  item.addEventListener("click", () => {

    userInput.value = item.innerText;

  });

});

questions.forEach((item) => {

  item.addEventListener("click", () => {

    userInput.value = item.innerText;

    sendMessage();

  });

});

// VOICE INPUT

const micBtn = document.getElementById("micBtn");

micBtn.addEventListener("click", () => {

  if (!('webkitSpeechRecognition' in window)) {

    alert("Voice recognition not supported");
    return;

  }

  const recognition = new webkitSpeechRecognition();

  recognition.lang = "en-US";

  recognition.start();

  recognition.onresult = function(event){

    const transcript = event.results[0][0].transcript;

    userInput.value = transcript;

  };

  recognition.onerror = function(){

    // alert("Voice recognition error 😢");

  };

});

console.log("JS Working");

sendBtn.onclick = function () {
    // alert("Button Clicked");
};