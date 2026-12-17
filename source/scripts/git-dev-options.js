/*
* GitHub only script
*
* Creates developer buttons - go to GitHub source version and contenEditable page edit buttons
*
*/

"use strict";

let devOptions = document.getElementById("devoptions");
let keywords = document.getElementById("pageKeywords");
let notedLinksList = document.getElementById("notedlinks");
let insertId = "test-banner";

let notedLinksArr, pageOrigin, 
    devlang = navigator.language || navigator.userLanguage || "en", 
    text = {
        en: {
            "edit": "Edit",
            "stop_edit": "Stop edit",
            "cache_edits": "Cache edits",
            "remove_edits": "Remove edits",
            "noted_links": "Noted links",
            "page_info": "Page information",
            "title": "Title",
            "subject": "Subject",
            "description": "Description",
            "keywords": "Keywords",
            "date_modified": "Date modified",
            "date_issued": "Date issued",
            "go_github": "Go to GitHub source",
            "repo_sitemap": "Repository sitemap",
            "metadata": "Metadata",
            "view_resolutions": "View page at different WET resolution widths",
            "page_widths": "WET page widths",
            "xs_device": "Extra small devices",
            "sm_device": "Small devices",
            "md_device": "Medium devices"
        }, 
        fr: {
            "edit": "Modifier", 
            "stop_edit": "Arrêter la modification", 
            "cache_edits": "Mettre les modifications en cache", 
            "remove_edits": "Supprimer les modifications", 
            "noted_links": "Liens notés", 
            "page_info": "Informations sur la page", 
            "title": "Titre", 
            "subject": "Sujet", 
            "description": "Description", 
            "keywords": "Mots-clés", 
            "date_modified": "Date de modification", 
            "date_issued": "Date de publication", 
            "go_github": "Aller à la source GitHub", 
            "repo_sitemap": "Plan du site du dépôt", 
            "metadata": "Métadonnées", 
            "view_resolutions": "Afficher la page selon différentes largeurs de résolution de la BOEW", 
            "page_widths": "Largeurs de page de la BOEW", 
            "xs_device": "Très petits appareils", 
            "sm_device": "Petits appareils", 
            "md_device": "Appareils moyens", 
            "tinyMCELang": "fr_FR", 
            "tinyMCELangPathFile": "/core-prototype/resources/tools/tinymce/langs/fr_FR.js" 
        }
    }, 
    tinyLanguage = "fr_FR";
    tinyLanguageUrl = "/core-prototype/resources/tools/tinymce/langs/fr_FR.js"; 
    getText = function getText(key) {
        let txtStr = text[devlang];

        if (txtStr && txtStr[key]) {
            return txtStr[key];
        }

        if (text.en && text.en[key]) {
            return text.en[key];
        }

        return key;
    }, 
    pageKey = location.pathname.replaceAll("/","").replaceAll(":","").replaceAll("-","").split(".").slice(0, -1).join(".").toLowerCase(), 
    pageStorage = localStorage.getItem(pageKey), 
    getGithubURL = function (pageURL) {
        let pageName = "", 
            githubURL = null;

        if (pageURL.indexOf(".htm") === -1) {
            pageName = "index.html";
        }

        switch (true) {
            // Generate GitHub.com URL's from [repo name].github.io URL's
            case pageURL.indexOf(".github.io/") > -1:
                githubURL = pageURL.toString().replace(new RegExp("^https:\/\/(.*?)\.github\.io\/(.*?)\/((?:.*)(?=\/))?(\/?.*\..+)?"), "https:\/\/github\.com\/$1\/$2\/blob\/main\/$3$4" + pageName);
                break;
            // Generate GitHub.com URL's from test.canada.ca URL's
            case pageURL.indexOf("://test.canada.ca/") > -1:
                githubURL = pageURL.toString().replace(new RegExp("^https:\/\/test\.canada\.ca\/(.*?)\/((?:.*)(?=\/))?(\/?.*\..+)?"), "https:\/\/github\.com\/gc-proto\/$1\/blob\/master\/$2$3" + pageName);
                break;
            // Generate GitHub.com URL's from [repo name].alpha.canada.ca URL's
            case pageURL.indexOf(".alpha.canada.ca/") > -1:
                githubURL = pageURL.toString().replace(new RegExp("^https:\/\/design\.cra-arc\.alpha\.canada\.ca\/(.*?)\/((?:.*)(?=\/))?(\/?.*\..+)?"), "https:\/\/github\.com\/alpha-canada-ca\/cra-ucd-guide\/blob\/main\/$1\/$2$3" + pageName);
                break;
            // Generate GitHub.com URL's from cra-test-arc.canada.ca URL's
            case pageURL.indexOf("://cra-test-arc.canada.ca/") > -1:
                githubURL = pageURL.toString().replace(new RegExp("^https:\/\/cra-test-arc\.canada\.ca\/(.*?)\/((?:.*)(?=\/))?(\/?.*\..+)?"), "https:\/\/github\.com\/cra-proto\/$1\/blob\/master\/$2$3" + pageName);
                break;
        }
        if (githubURL !== null) {
            return githubURL;
        } else {
            return "";
        }
    };

if (devlang.toLowerCase().startsWith("fr") === true) {
    devlang = "fr";
} else {
    devlang = "en";
}

document.addEventListener("DOMContentLoaded", function initDevOpts(event) {
    let devOptionsLocStore = null, 
        editStartContent = "";

    if (devOptions !== null && "locStorage" in devOptions.dataset && devOptions.dataset.locStorage !== "") {
        devOptionsLocStore = localStorage.getItem(devOptions.dataset.locStorage);
    }

    if (devOptionsLocStore === "true" || (devOptions !== null && devOptions.value.toLowerCase() === "true" && devOptionsLocStore !== "false")) {
//document.addEventListener("readystatechange", function(event) {
//    if (event.target.readyState === "complete") {
        $("#site-banner-inc").on("wb-contentupdated", function () {
            let pageInfo, metaElms, metaElm, metaFieldName, metaFragmentInfo, startOrder, endOrder, metadataKey, key, i, 
                insertElm = document.getElementById(insertId), 
                gitURL = "", 
                githubLinkInfo = "", 
                sitemapURL = "", 
                notedLinkInfo = "", 
                metadataInfo = "", 
                additionalMetaInfo = "", 
                metaElmArr = {}, 
                pageMetaArr = {}, 
                hasKeywordAttr = false, 
                overlaySec = "", 
                overlayBox = document.querySelector(".wb-lbx"), 
                initOverlayEvent = new CustomEvent("wb-init.wb-lbx", {
                    bubbles: true, 
                    cancelable: true
                }), 
                setEditButton = function setEditButton() {
                    document.getElementById("editBtn").title = getText("edit");
                    document.getElementById("editIcon").classList.remove("glyphicon-remove", "glyphicon-floppy-disk");
                    document.getElementById("editIcon").classList.add("glyphicon-edit");
                    document.getElementById("iconText").innerHTML = getText("edit");
                }, 
                setStopEditButton = function setStopEditButton() {
                    document.getElementById("editBtn").title = getText("stop_edit");
                    document.getElementById("editIcon").classList.remove("glyphicon-edit", "glyphicon-floppy-disk");
                    document.getElementById("editIcon").classList.add("glyphicon-remove");
                    document.getElementById("iconText").innerHTML = getText("stop_edit");
                }, 
                setCacheButton = function setCacheButton() {
                    document.getElementById("editBtn").title = getText("cache_edits");
                    document.getElementById("editIcon").classList.remove("glyphicon-edit", "glyphicon-remove");
                    document.getElementById("editIcon").classList.add("glyphicon-floppy-disk");
                    document.getElementById("iconText").innerHTML = getText("cache_edits");
                }, 
                tinyMCEInit = function () {
                    let tinyLanguage = "en";
                    let tinyLanguageUrl = undefined;

                    if (devlang && devlang === "fr") {
                        tinyLanguage = getText("tinyMCELang");
                        tinyLanguageUrl = getText("tinyMCELangPathFile"); 
                    }

                    tinymce.remove();
                    tinymce.init({
                        promotion: false, 
                        license_key: "gpl", 
                        language: tinyLanguage, 
                        language_url: tinyLanguageUrl,
                        init_instance_callback: function (ed) {
                            pageOrigin = document.querySelector("main").innerHTML;

                            // Load modified page content if it exists from local Storage
                            if (localStorage.getItem(pageKey)) {
                                document.querySelector("main").innerHTML = localStorage.getItem(pageKey);
                            }
                            ed.execCommand("mceVisualBlocks");
                        }, 
                        setup: function (ed) {
                            ed.on("input Change NodeChange keyup", function (e) {
                                if (e.originalEvent === undefined || ("command" in e.originalEvent === false && ("focusedEditor" in e.originalEvent === true && e.originalEvent.focusedEditor !== null)) || ("command" in e.originalEvent === true && e.originalEvent.command !== "mceVisualBlocks" && e.originalEvent.command !== "mceVisualChars")) {
                                    switch (document.querySelector("main").innerHTML) {
                                        case pageOrigin:
                                            localStorage.removeItem(pageKey);
                                            pageStorage = null;
                                            document.getElementById("deleteChangeBtn").classList.add("hidden");
                                            setStopEditButton();
                                            break;
                                        case editStartContent:
                                        case pageStorage:
                                            setStopEditButton();
                                            break;
                                        default:
                                            setCacheButton();
                                            break;
                                    }
                                }
                            });
                        }, 
                        plugins: "accordion advlist anchor autolink autoresize charmap code codesample fullscreen help image importcss link lists media nonbreaking pagebreak quickbars searchreplace table visualblocks visualchars save", 
                        toolbar: "undo redo | searchreplace | blocks styles removeformat | bold code | bullist numlist table | link unlink anchor | outdent indent alignnone | hr nonbreaking charmap | visualblocks visualchars | help", 
                        inline: true, 
                        quickbars_image_toolbar: false, 
                        quickbars_selection_toolbar: true, 
                        quickbars_insert_toolbar: false, 
                        relative_urls: false, 
                        entity_encoding: "raw", 
                        importcss_append: true, 
                        content_css: "https://wet-boew.github.io/themes-dist/GCWeb/GCWeb/css/theme.min.css", 
                        selector: "main"
                    });
                };

            // Add toolbar and buttons
            if (insertElm !== null) {
                gitURL = getGithubURL(window.location.origin + window.location.pathname);
                pageInfo = "<div id=\"devtoolbar\" class=\"pull-right mrgn-rght-md\">\n    <ul class=\"btn-toolbar list-inline\" role=\"toolbar\">\n        <li id=\"editBtnGrp\" class=\"btn-group\">";
                pageInfo = pageInfo + "<a id=\"editBtn\" class=\"btn btn-default btn-sm\" data-exit=\"false\" href=\"\" title=\"" + getText("edit") + "\"><span id=\"editIcon\" class=\"glyphicon glyphicon-edit mrgn-tp-sm\"></span><span id=\"iconText\" class=\"wb-inv\">" + getText("edit") + "</span></a>";
                pageInfo = pageInfo + "<a id=\"deleteChangeBtn\" class=\"btn btn-default btn-sm";
                if (localStorage.getItem(pageKey) === null) {
                    pageInfo = pageInfo + " hidden";
                }

                pageInfo = pageInfo + "\" title=\"" + getText("remove_edits") + "\" href=\"#\"><span class=\"glyphicon glyphicon-trash mrgn-tp-sm\"></span><span class=\"wb-inv\">" + getText("remove_edits") + "</span></a>";
                pageInfo = pageInfo + "</li>\n";
                if (notedLinksList !== null) {
                    if (notedLinksList.dataset.sitemap !== undefined) {
                        sitemapURL = notedLinksList.dataset.sitemap;
                    }
                    if (notedLinksList.value !== "") {
                        notedLinksArr = JSON.parse(notedLinksList.value);
                        if ((notedLinksArr.length === 1 && notedLinksArr[0].sourcetitle.trim() !== "") || notedLinksArr.length > 1) {
                            notedLinkInfo = "<h3 class=\"mrgn-tp-sm\">" + getText("noted_links") + "</h3>\n<ul id=\"notedpages-links\" class=\"list-inline mrgn-bttm-0\">\n";
                            notedLinksArr.forEach(function addNotedLinks(notedLinksData) {
                               notedLinkInfo = notedLinkInfo + "<li><span class=\"glyphicon glyphicon-link mrgn-rght-sm\"></span><a data-exit=\"false\" href=\"" + notedLinksData.sourcelink + "\" target=\"_blank\">" + notedLinksData.sourcetitle + "</a></li>\n";
                            });
                            notedLinkInfo = notedLinkInfo + "</ul>\n";
                        }
                    }
                }

                startOrder = ["dcterms.title", "dcterms.subject", "dcterms.description", "dcterms.keywords"];
                for (i = 0; i < startOrder.length; i = i + 1) {
                    key = startOrder[i];
                    pageMetaArr[key] = key.replace("dcterms.", "");
                }

                endOrder = ["dcterms.issued", "dcterms.modified"];
                for (i = 0; i < endOrder.length; i = i + 1) {
                    key = endOrder[i];
                    pageMetaArr[key] = "date_" + key.replace("dcterms.", "");
                }

                if (keywords !== null && keywords.value.trim() !== "") {
                    metaElmArr["dcterms.keywords"] = "<p><strong>" + getText("keywords") + "</strong>:&nbsp;<span id=\"pageKeywords\" class=\"mrgn-lft-sm\">" + keywords.value + "</span></p>\n";
                    hasKeywordAttr = true;
                }

                metaElms = document.querySelectorAll("head meta");
                for (i = 0; i < metaElms.length; i = i + 1) {
                    metaElm = metaElms[i];
                    if (metaElm !== null && "content" in metaElm === true && metaElm.content.trim() !== "") {
                        metaFieldName = metaElm.getAttribute("name");
                        if (metaFieldName !== null && metaFieldName.trim() !== "") {
                            metaFieldName = metaFieldName.trim().toLowerCase();
                            if (metaFieldName === "dcterms.keywords" && hasKeywordAttr === true) {
                                continue;
                            }
                            if (metaFieldName in pageMetaArr === true) {
                                metadataKey = pageMetaArr[metaFieldName];
                            } else {
                                metadataKey = metaFieldName.replace("dcterms.", "");
                            }
                            metaFragmentInfo = "<p class=\"mrgn-bttm-sm\"><strong>" + getText(metadataKey) + "</strong>:&nbsp;" + metaElm.content.trim() + "</p>\n";
                            if (startOrder.indexOf(metaFieldName) !== -1 || endOrder.indexOf(metaFieldName) !== -1) {
                                metaElmArr[metaFieldName] = metaFragmentInfo;
                            } else {
                                additionalMetaInfo = additionalMetaInfo + metaFragmentInfo;
                            }
                        }
                    }
                }

                for (i = 0; i < startOrder.length; i = i + 1) {
                    key = startOrder[i];
                    if (key in metaElmArr === true) {
                        metadataInfo = metadataInfo + metaElmArr[key];
                    }
                }

                metadataInfo = metadataInfo + additionalMetaInfo;
                for (i = 0; i < endOrder.length; i = i + 1) {
                    key = endOrder[i];
                    if (key in metaElmArr === true) {
                        metadataInfo = metadataInfo + metaElmArr[key];
                    }
                }

                pageInfo = pageInfo + "        <li id=\"resBtnGrp\" class=\"btn-group\"><a id=\"resolutionBtn\" class=\"btn btn-default btn-sm\" data-exit=\"false\" href=\"#\" title=\"" + getText("view_resolutions") + "\" target=\"_blank\"><span class=\"glyphicon glyphicon-resize-horizontal mrgn-tp-sm\"></span><span class=\"wb-inv\">" + getText("view_resolutions") + "</span></a></li>\n";

                if (sitemapURL !== "" || gitURL !== "") {
                    githubLinkInfo = githubLinkInfo + "    <ul class=\"list-inline\">\n";
                    if (sitemapURL !== "") {
                        githubLinkInfo = githubLinkInfo + "        <li><a id=\"sitemapOverlayBtn\" data-exit=\"false\" href=\"" + sitemapURL + "\" target=\"_blank\"><span class=\"fa fa-sitemap mrgn-tp-sm mrgn-rght-sm\"></span>" + getText("repo_sitemap") + "</a></li>\n";
                    }
                    if (gitURL !== "") {
                        githubLinkInfo = githubLinkInfo + "        <li><a id=\"githubOverlayBtn\" data-exit=\"false\" href=\"#\" target=\"_blank\"><span class=\"fab fa-github mrgn-tp-sm mrgn-rght-sm\"></span>" + getText("go_github") + "</a></li>\n";
                    }
                    githubLinkInfo = githubLinkInfo + "    </ul>\n";
                }

                if (notedLinkInfo + githubLinkInfo + metadataInfo !== "") {
                    pageInfo = pageInfo + "        <li id=\"pageInfoBtnGrp\" class=\"btn-group\"><a id=\"pageInfoBtn\" class=\"btn btn-default btn-sm wb-lbx\" data-exit=\"false\" href=\"#dev-page-info\" aria-controls=\"dev-page-info\" role=\"button\" title=\"" + getText("page_info") + "\"><span class=\"glyphicon glyphicon-info-sign mrgn-tp-sm\"></span><span class=\"wb-inv\">" + getText("page_info") + "</span></a></li>\n";
                }

                if (gitURL !== "") {
                    pageInfo = pageInfo + "        <li id=\"githubBtnGrp\" class=\"btn-group\"><a id=\"githubBtn\" class=\"btn btn-default btn-sm\" data-exit=\"false\" href=\"#\" title=\"" + getText("go_github") + "\" target=\"_blank\"><span class=\"fab fa-github mrgn-tp-sm\"></span><span class=\"wb-inv\">" + getText("go_github") + "</span></a></li>\n";
                }

                pageInfo = pageInfo + "    </ul>\n</div>\n";
                insertElm.innerHTML = pageInfo + insertElm.innerHTML;
                if (notedLinkInfo + githubLinkInfo + metadataInfo !== "") {
                    overlaySec = overlaySec + "<section id=\"dev-page-info\" class=\"mfp-hide modal-dialog modal-content overlay-def\">\n    <header class=\"modal-header\">\n        <h2 class=\"modal-title\">" + getText("page_info") + "</h2>\n    </header>\n    <div id=\"dev-info-body\" class=\"modal-body\">\n";
                    overlaySec = overlaySec + notedLinkInfo;
                    overlaySec = overlaySec + githubLinkInfo;
                    if (notedLinkInfo + githubLinkInfo !== "" && metadataInfo !== "") {
                        overlaySec = overlaySec + "\n<hr>\n";
                    }
                    if (metadataInfo !== "") {
                        overlaySec = overlaySec + "<h3 class=\"mrgn-tp-sm mrgn-bttm-md\">" + getText("metadata") + "</h3>\n" + metadataInfo;
                    }
                    overlaySec = overlaySec + "\n    </div>\n</section>\n";
                    insertElm.outerHTML = insertElm.outerHTML + overlaySec;

                    if (overlayBox !== null) {
                        overlayBox.dispatchEvent(initOverlayEvent);
                    }
                }
            }

            if (document.getElementById("devtoolbar") !== null) {

                // Initialize Edit button
                if (document.getElementById("editBtn") !== null) {
                    document.getElementById("editBtn").addEventListener("click", function (event) {
                        let currentContent, 
                            editArea = document.querySelector("main");

                        if (editArea !== null) {
                            currentContent = editArea.innerHTML;
                            if (editArea.contentEditable === "true") {

                                // Caches current modified page content to local storage
                                if (editStartContent !== "") {
                                    if (pageOrigin === currentContent) {
                                        localStorage.removeItem(pageKey);
                                        document.getElementById("deleteChangeBtn").classList.add("hidden");

                                    } else if (editStartContent !== currentContent) {
                                        localStorage.setItem(pageKey, currentContent);
                                        document.getElementById("deleteChangeBtn").classList.remove("hidden");
                                    }
                                    editStartContent = "";
                                }
                                editArea.contentEditable = "false";
                                tinymce.remove();
                                setEditButton();
                                // document.designMode = "off";
                            } else {
                                tinyMCEInit();
                                editArea.contentEditable = "true";
                                editStartContent = editArea.innerHTML;
                                setStopEditButton();
                                // document.designMode = "on";
                            }
                        }
                        void 0;
                        event.preventDefault();
                    });
                }

                // Delete page edits button
                document.getElementById("deleteChangeBtn").addEventListener("click", function() {
                    document.querySelector("main").innerHTML = pageOrigin;
                    localStorage.removeItem(pageKey);
                    editStartContent = "";
                    document.getElementById("deleteChangeBtn").classList.add("hidden");
                    setEditButton();
                });

                // resize page width button
                document.getElementById("resolutionBtn").addEventListener("click", function() {
                    let defaultFrameHeight = 505, 
                        frameWidthXS = 480, 
                        frameWidthSM = 991, 
                        frameWidthMD = 1199, 
                        frameWidthXSmax = 767, 
                        frameWidthSMmax = 991, 
                        frameWidthMDmax = 1199, 
                        generateResolutionPage = function generateResolutionPage(pageURL) {
                            let header, resPage, pgtitle, iframe, 
                                resArr = [
                                    { width: frameWidthXS, label: getText("xs_device") + " (<768px)" }, 
                                    { width: frameWidthSM, label: getText("sm_device") + " (<992px)" }, 
                                    { width: frameWidthMD, label: getText("md_device") + " (<1200px)" }, 
                                ], 
                                getFilenameFromUrlSplit = function (pageURL) {
                                    let filenameWithParams, questionMarkIndex;

                                    if (pageURL) {
                                        filenameWithParams = pageURL.split("/").pop();
                                        questionMarkIndex = filenameWithParams.indexOf("?");
                                        if (questionMarkIndex !== -1) {
                                            return filenameWithParams.substring(0, questionMarkIndex);
                                        }
                                        return filenameWithParams;
                                    }
                                    return "";
                                };

                            resPage = window.open("", "_blank").document;
                            if (resPage !== null || resPage.closed === false) {
                                header = resPage.createElement("h1");
                                header.textContent = pageURL;
                                resPage.body.appendChild(header);
                                resArr.forEach(function (sizedata) {
                                    let subhead = resPage.createElement("h2"), 
                                        sp = resPage.createElement("span"), 
                                        frameContainer = resPage.createElement("div");

                                    iframe = resPage.createElement("iframe");
                                    subhead.textContent = sizedata.label + " ";
                                    sp.style.color = "palegoldenrod";
                                    sp.textContent = sizedata.width + "px";
                                    subhead.appendChild(sp);
                                    subhead.style.background = "black";
                                    subhead.style.color = "white";
                                    subhead.style.padding = "10px 20px";
                                    frameContainer.appendChild(subhead);
                                    iframe.src = pageURL;
                                    iframe.sandbox = "allow-scripts";
                                    iframe.style.width = sizedata.width + "px";
                                    iframe.style.border = "2px solid black";
                                    iframe.style.height = defaultFrameHeight + "px";
                                    iframe.draggable = "true";
                                    frameContainer.appendChild(iframe);
                                    resPage.body.appendChild(frameContainer);
                                }, resPage);
                                pgtitle = resPage.createElement("title");
                                pgtitle.textContent = getText("page_widths") + " [" + getFilenameFromUrlSplit(pageURL) + "]";
                                resPage.head.appendChild(pgtitle);
                            }
                        }, 
                        getQueryEl = function getQueryEl(field, val) {
                            // Get a querystring value
                            const params = new Proxy(new URLSearchParams(window.location.search), {
                                get: (searchParams, prop) => searchParams.get(prop), 
                            });

                            if (params[field] !== null) {
                                return params[field];
                            }
                            return val;
                        }, 
                        getFrameWidth = function getFrameWidth(widthval, queryVal, minwidth, maxwidth) {
                            widthval = getQueryEl(queryVal, widthval);
                            if (widthval > maxwidth) {
                                return widthval = maxwidth;
                            } else if (widthval < minwidth) {
                                return (widthval = minwidth);
                            }
                            return widthval;
                        };

                    defaultFrameHeight = getQueryEl("ifheight", defaultFrameHeight);
                    frameWidthXS = getFrameWidth(frameWidthXS, "ifwidthxs", 0, frameWidthXSmax)
                    frameWidthSM = getFrameWidth(frameWidthSM, "ifwidthsm", frameWidthXSmax + 1, frameWidthSMmax);
                    frameWidthMD = getFrameWidth(frameWidthMD, "ifwidthmd", frameWidthSMmax + 1, frameWidthMDmax);
                    generateResolutionPage(window.location.origin + window.location.pathname);
                });

                // Initialize GitHub button
                if (gitURL !== "") {
                    if (document.getElementById("githubBtn") !== null) {
                        document.getElementById("githubBtn").href = gitURL;
                    }

                    if (document.getElementById("githubOverlayBtn") !== null) {
                        document.getElementById("githubOverlayBtn").href = gitURL;
                    }
                }
            }
        });
    }
//});
//    }
}, { once: true });
