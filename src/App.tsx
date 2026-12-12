import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Box,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  Heart,
  Mail,
  MapPin,
  Phone,
  Search,
  Trash2,
  User,
} from 'lucide-react';
import { CropImage } from './components/CropImage';
import {
  Gallery3D,
  type Gallery3DHandle,
  SMALL_SCREEN_QUERY,
} from './components/Gallery3D';
import { PdfCanvasViewer } from './components/PdfCanvasViewer';
import {
  AWARDS,
  CERTIFICATES,
  CV_PDF_URL,
  DRIVE_FOLDER_URL,
  getRoomItems,
  ORG_EXPERIENCE,
  PORTFOLIO_ACCORDIONS,
  PRESENTATION_OPTIONS,
  PROFILE,
  type RoomId,
  SOCIAL_MEDIA_CALENDARS,
  WORK_EXPERIENCE,
  WORKS,
} from './data/portfolio';

type ViewMode = 'gallery' | 'page' | 'list';
type ModalKind =
  | null
  | 'search'
  | 'about'
  | 'experience'
  | 'contact'
  | 'saved'
  | 'cv';

interface BriefItem {
  key: string;
  room: RoomId;
  index: number;
  scope: string;
}

interface SavedKey {
  room: RoomId;
  index: number;
}

interface FlyerState {
  room: RoomId;
  printIndex: number;
  sourceRect: DOMRect;
  targetRect: DOMRect;
}

export default function App() {
  const galleryRef = useRef<Gallery3DHandle | null>(null);
  const pageElRef = useRef<HTMLElement | null>(null);
  const pageImgBoxRef = useRef<HTMLDivElement | null>(null);
  const flyerElRef = useRef<HTMLDivElement | null>(null);

  const [introReady, setIntroReady] = useState(false);
  const [roomTransitioning, setRoomTransitioning] = useState(false);
  const [activeRoom, setActiveRoom] = useState<RoomId>('portfolio');
  const [viewMode, setViewMode] = useState<ViewMode>('gallery');
  const [focusedWork, setFocusedWork] = useState<number | null>(null);
  const [lastIndexByRoom, setLastIndexByRoom] = useState<
    Record<RoomId, number>
  >({
    portfolio: 0,
    certificates: 0,
  });
  const [activeItem, setActiveItem] = useState<{ room: RoomId; index: number }>(
    { room: 'portfolio', index: 0 },
  );
  const [pill, setPill] = useState<{ visible: boolean; x: number; y: number }>({
    visible: false,
    x: 0,
    y: 0,
  });

  // Case study / Certificate detail selections
  const [selectedDeliverable, setSelectedDeliverable] = useState<string>(
    WORKS[0].deliverables[0],
  );
  const [selectedTool, setSelectedTool] = useState<string>(WORKS[0].tools[0]);
  const [selectedScope, setSelectedScope] = useState<string>(
    WORKS[0].scopes[0],
  );
  const [selectedFrame, setSelectedFrame] = useState<string>(
    PRESENTATION_OPTIONS[0].id,
  );
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  // Page reveal / flyer states
  const [flyer, setFlyer] = useState<FlyerState | null>(null);
  const [pageImgVisible, setPageImgVisible] = useState<boolean>(true);
  const [detailsVisible, setDetailsVisible] = useState<boolean>(true);
  const detailsTimerRef = useRef<number | null>(null);

  // Shortlist / Inquiry Brief drawer & saved works & modals
  const [briefItems, setBriefItems] = useState<BriefItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [enteringKey, setEnteringKey] = useState<string | null>(null);
  const enteringTimerRef = useRef<number | null>(null);
  const [inquiryNotice, setInquiryNotice] = useState<string | null>(null);

  const [savedItems, setSavedItems] = useState<SavedKey[]>([]);
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const briefCount = briefItems.length;

  const isReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clearOpenTimers = () => {
    if (detailsTimerRef.current !== null) {
      window.clearTimeout(detailsTimerRef.current);
      detailsTimerRef.current = null;
    }
  };

  const switchRoom = useCallback(
    (nextRoom: RoomId, targetView: ViewMode = 'gallery') => {
      clearOpenTimers();
      setFlyer(null);
      setPageImgVisible(true);
      setDetailsVisible(true);
      setPill({ visible: false, x: 0, y: 0 });
      setActiveModal(null);

      if (nextRoom !== activeRoom) {
        if (!isReducedMotion() && targetView === 'gallery') {
          setRoomTransitioning(true);
          window.setTimeout(() => {
            setActiveRoom(nextRoom);
            setFocusedWork(null);
            setViewMode(targetView);
            window.setTimeout(() => {
              setRoomTransitioning(false);
            }, 140);
          }, 180);
          return;
        }
        setActiveRoom(nextRoom);
        setFocusedWork(null);
      }

      setViewMode(targetView);
    },
    [activeRoom],
  );

  const openItemWithFlyer = useCallback(
    (room: RoomId, itemIndex: number, sourceRect: DOMRect | null) => {
      clearOpenTimers();
      const item = getRoomItems(room)[itemIndex];
      setActiveRoom(room);
      setActiveItem({ room, index: itemIndex });
      setLastIndexByRoom((prev) => ({ ...prev, [room]: itemIndex }));
      setSelectedDeliverable(item.deliverables[0]);
      setSelectedTool(item.tools[0]);
      setSelectedScope(item.scopes[0]);
      setOpenAccordion(null);
      setPill({ visible: false, x: 0, y: 0 });
      setActiveModal(null);

      const wasPage = viewMode === 'page';
      setViewMode('page');

      const reduced = isReducedMotion();
      if (reduced || !sourceRect) {
        if (pageElRef.current) {
          pageElRef.current.scrollTo({ top: 0, behavior: 'auto' });
        }
        setFlyer(null);
        setPageImgVisible(true);
        setDetailsVisible(true);
        return;
      }

      setPageImgVisible(false);
      setDetailsVisible(false);

      const pageEl = pageElRef.current;
      const isSmall = window.matchMedia(SMALL_SCREEN_QUERY).matches;
      const prevScrollTop = pageEl ? pageEl.scrollTop : 0;

      if (wasPage && pageEl) {
        pageEl.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (pageEl) {
        pageEl.scrollTop = 0;
      }

      requestAnimationFrame(() => {
        const boxEl = pageImgBoxRef.current;
        if (!boxEl) {
          setPageImgVisible(true);
          setDetailsVisible(true);
          return;
        }
        const rawTarget = boxEl.getBoundingClientRect();
        const targetRect =
          wasPage && isSmall && prevScrollTop > 0
            ? new DOMRect(
                rawTarget.left,
                rawTarget.top + prevScrollTop,
                rawTarget.width,
                rawTarget.height,
              )
            : rawTarget;

        setFlyer({
          room,
          printIndex: itemIndex,
          sourceRect,
          targetRect,
        });
      });

      detailsTimerRef.current = window.setTimeout(() => {
        setDetailsVisible(true);
      }, 1000);
    },
    [viewMode],
  );

  useEffect(() => {
    if (!flyer) return;
    const el = flyerElRef.current;
    if (!el) return;

    const { sourceRect, targetRect } = flyer;
    const dx = sourceRect.left - targetRect.left;
    const dy = sourceRect.top - targetRect.top;
    const sx = targetRect.width > 0 ? sourceRect.width / targetRect.width : 1;
    const sy =
      targetRect.height > 0 ? sourceRect.height / targetRect.height : 1;

    const anim = el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
        { transform: 'translate(0px, 0px) scale(1, 1)' },
      ],
      {
        duration: 300,
        easing: 'cubic-bezier(.25,.75,.25,1)',
        fill: 'forwards',
      },
    );

    anim.onfinish = () => {
      setPageImgVisible(true);
      setFlyer(null);
    };

    return () => {
      anim.cancel();
    };
  }, [flyer]);

  const handleBackToGallery = useCallback(
    (targetRoom?: RoomId, targetIndex?: number) => {
      clearOpenTimers();
      setFlyer(null);
      setPageImgVisible(true);
      setDetailsVisible(true);
      const roomToOpen = targetRoom ?? activeRoom;
      const returningFromOverlay = viewMode !== 'gallery';
      setActiveRoom(roomToOpen);
      setViewMode('gallery');
      setActiveModal(null);

      if (returningFromOverlay) {
        const idx = targetIndex ?? lastIndexByRoom[roomToOpen];
        window.setTimeout(() => {
          galleryRef.current?.focusPrintByIndex(idx);
        }, 40);
      }
    },
    [viewMode, activeRoom, lastIndexByRoom],
  );

  const handleOpenList = useCallback((roomOverride?: RoomId) => {
    clearOpenTimers();
    setFlyer(null);
    setPill({ visible: false, x: 0, y: 0 });
    setActiveModal(null);
    if (roomOverride) {
      setActiveRoom(roomOverride);
    }
    setViewMode('list');
  }, []);

  const handleCardClick = (
    room: RoomId,
    itemIndex: number,
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    const imgWrap = e.currentTarget.querySelector(
      '.print-card-img-wrap',
    ) as HTMLElement | null;
    const rect = imgWrap ? imgWrap.getBoundingClientRect() : null;
    openItemWithFlyer(room, itemIndex, rect);
  };

  const handleAddToBrief = () => {
    const key = `${activeItem.room}:${activeItem.index}`;
    setInquiryNotice(null);

    if (enteringTimerRef.current !== null) {
      window.clearTimeout(enteringTimerRef.current);
    }

    const reduced = isReducedMotion();
    if (!reduced) {
      setEnteringKey(key);
    }

    setBriefItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, scope: `${selectedDeliverable} · ${selectedTool}` }
            : item,
        );
      }
      return [
        ...prev,
        {
          key,
          room: activeItem.room,
          index: activeItem.index,
          scope: `${selectedDeliverable} · ${selectedTool}`,
        },
      ];
    });

    setDrawerOpen(true);

    if (!reduced) {
      enteringTimerRef.current = window.setTimeout(() => {
        setEnteringKey(null);
      }, 750);
    }
  };

  const removeBriefItem = (key: string) => {
    setBriefItems((prev) => prev.filter((item) => item.key !== key));
  };

  const toggleSaveItem = (room: RoomId, index: number) => {
    setSavedItems((prev) => {
      const exists = prev.some((s) => s.room === room && s.index === index);
      if (exists) {
        return prev.filter((s) => !(s.room === room && s.index === index));
      }
      return [...prev, { room, index }];
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveModal((prev) => (prev === 'search' ? null : 'search'));
        return;
      }

      if (e.key === 'Escape') {
        if (activeModal) {
          setActiveModal(null);
          return;
        }
        if (drawerOpen) {
          setDrawerOpen(false);
          return;
        }
        if (viewMode === 'gallery' && galleryRef.current?.isFocused()) {
          galleryRef.current.stepBack();
          return;
        }
        if (viewMode !== 'gallery') {
          handleBackToGallery();
          return;
        }
      }

      if (viewMode === 'gallery' && !activeModal && !drawerOpen) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          galleryRef.current?.stepArrow(1);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          galleryRef.current?.stepArrow(-1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, drawerOpen, viewMode, handleBackToGallery]);

  const currentWork = getRoomItems(activeItem.room)[activeItem.index];
  const isSaved = savedItems.some(
    (s) => s.room === activeItem.room && s.index === activeItem.index,
  );

  const relatedItems = useMemo(() => {
    const items = getRoomItems(activeItem.room);
    return [0, 1, 2, 3].map(
      (offset) => items[(activeItem.index + offset) % items.length],
    );
  }, [activeItem]);

  const listItems = useMemo(() => getRoomItems(activeRoom), [activeRoom]);

  const allCombinedItems = useMemo(() => [...WORKS, ...CERTIFICATES], []);

  const filteredSearchItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allCombinedItems;
    return allCombinedItems.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.client.toLowerCase().includes(q) ||
        w.discipline.toLowerCase().includes(q) ||
        w.room.toLowerCase().includes(q) ||
        w.tools.some((t) => t.toLowerCase().includes(q)) ||
        w.description.toLowerCase().includes(q),
    );
  }, [searchQuery, allCombinedItems]);

  const frameBoxModifier =
    selectedFrame === 'Gallery Frame'
      ? 'page-print-box--classic'
      : selectedFrame === 'Dark Presentation'
        ? 'page-print-box--dark'
        : '';

  const introClass = introReady ? 'intro-ready' : '';
  const navSolid = viewMode !== 'gallery';
  const veilHidden = introReady && !roomTransitioning;

  const getAccordionBody = (id: string) => {
    if (id === 'context') {
      return `${currentWork.role} at ${currentWork.client} (${currentWork.year}). ${currentWork.context}`;
    }
    if (id === 'tools') {
      return `Core toolkit: ${PROFILE.tools.join(' · ')}. Expertise spans ${PROFILE.expertise.join(', ')}.`;
    }
    return `${PROFILE.education.degree} at ${PROFILE.education.school} (${PROFILE.education.graduation}). Awards: 2nd Place Poster Design (VOCREATION 2026, Makassar) & Finalist APAC Strategic Risk Case Competition 2026 (Verified on Credly). Languages: ${PROFILE.languages.join(', ')}.`;
  };

  return (
    <div className={introClass}>
      {/* 1. Nav */}
      <header className={`nav ${navSolid ? 'nav--solid' : ''}`}>
        <button
          type="button"
          className="nav-logo nav-item-intro"
          style={{ '--intro-delay': '550ms' } as React.CSSProperties}
          onClick={() => handleBackToGallery('portfolio')}
        >
          Clarice Dorien
        </button>

        <nav className="nav-links" aria-label="Primary">
          <button
            type="button"
            className="nav-link nav-item-intro"
            style={{ '--intro-delay': '610ms' } as React.CSSProperties}
            aria-current={
              viewMode === 'gallery' && activeRoom === 'portfolio'
                ? 'page'
                : undefined
            }
            onClick={() => switchRoom('portfolio', 'gallery')}
          >
            Portfolio
          </button>
          <button
            type="button"
            className="nav-link nav-item-intro"
            style={{ '--intro-delay': '670ms' } as React.CSSProperties}
            aria-current={
              viewMode === 'gallery' && activeRoom === 'certificates'
                ? 'page'
                : undefined
            }
            onClick={() => switchRoom('certificates', 'gallery')}
          >
            Certificates
          </button>
          <button
            type="button"
            className="nav-link nav-item-intro"
            style={{ '--intro-delay': '730ms' } as React.CSSProperties}
            aria-current={viewMode === 'list' ? 'page' : undefined}
            onClick={() => handleOpenList()}
          >
            Index
          </button>
          <button
            type="button"
            className="nav-link nav-item-intro"
            style={{ '--intro-delay': '790ms' } as React.CSSProperties}
            onClick={() => setActiveModal('about')}
          >
            About
          </button>
          <button
            type="button"
            className="nav-link nav-item-intro"
            style={{ '--intro-delay': '850ms' } as React.CSSProperties}
            onClick={() => setActiveModal('experience')}
          >
            Experience
          </button>
          <button
            type="button"
            className="nav-link nav-item-intro"
            style={{ '--intro-delay': '890ms' } as React.CSSProperties}
            onClick={() => setActiveModal('contact')}
          >
            Contact
          </button>
        </nav>

        <div className="nav-right">
          <button
            type="button"
            className="nav-search nav-item-intro"
            style={{ '--intro-delay': '930ms' } as React.CSSProperties}
            onClick={() => setActiveModal('search')}
            aria-label="Search works and certificates"
          >
            <Search className="nav-search-icon" aria-hidden="true" />
            <span className="nav-search-label">Search…</span>
            <kbd className="nav-kbd">⌘K</kbd>
          </button>

          <button
            type="button"
            className="nav-currency nav-item-intro"
            style={{ '--intro-delay': '970ms' } as React.CSSProperties}
            onClick={() => setActiveModal('cv')}
            aria-label="Open CV PDF preview"
          >
            <FileText
              className="nav-currency-chev"
              style={{ width: '11px', height: '11px' }}
              aria-hidden="true"
            />
            <span>CV PDF</span>
          </button>

          <button
            type="button"
            className="nav-icon-btn nav-account nav-item-intro"
            style={{ '--intro-delay': '1030ms' } as React.CSSProperties}
            onClick={() => setActiveModal('about')}
            aria-label="Profile & CV"
          >
            <User className="nav-icon-svg" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="nav-icon-btn nav-heart nav-item-intro"
            style={{ '--intro-delay': '1090ms' } as React.CSSProperties}
            onClick={() => setActiveModal('saved')}
            aria-label="Saved works"
          >
            <Heart className="nav-icon-svg" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="nav-icon-btn nav-bag nav-item-intro"
            style={{ '--intro-delay': '1150ms' } as React.CSSProperties}
            onClick={() => setDrawerOpen(true)}
            aria-label={`Project shortlist (${briefCount} items)`}
          >
            <Briefcase className="nav-icon-svg" aria-hidden="true" />
            {briefCount > 0 && (
              <span className="nav-bag-badge">{briefCount}</span>
            )}
          </button>
        </div>
      </header>

      {/* 2. Gallery & Veil */}
      <Gallery3D
        ref={galleryRef}
        room={activeRoom}
        paused={viewMode !== 'gallery' || drawerOpen || activeModal !== null}
        onReady={() => setIntroReady(true)}
        onFocusChange={(idx) => {
          setFocusedWork(idx);
          if (idx !== null) {
            setLastIndexByRoom((prev) => ({ ...prev, [activeRoom]: idx }));
          } else {
            setPill({ visible: false, x: 0, y: 0 });
          }
        }}
        onHoverPill={setPill}
        onOpenPrint={(idx, rect) => openItemWithFlyer(activeRoom, idx, rect)}
      />

      <div
        id="veil"
        className={veilHidden ? 'is-hidden' : ''}
        style={{
          background: activeRoom === 'certificates' ? '#FDF5F3' : 'var(--wall)',
        }}
        aria-hidden="true"
      />

      {/* 3. Gallery UI */}
      <div className={`gui ${viewMode !== 'gallery' ? 'is-hidden' : ''}`}>
        {/* Room Switcher (Portfolio Room vs Certificates Room) */}
        <div
          className="gui-rooms"
          role="tablist"
          aria-label="Select gallery room"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeRoom === 'portfolio'}
            className={`gui-room-btn ${activeRoom === 'portfolio' ? 'is-active' : ''}`}
            onClick={() => switchRoom('portfolio', 'gallery')}
          >
            01 · PORTFOLIO ROOM
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeRoom === 'certificates'}
            className={`gui-room-btn ${activeRoom === 'certificates' ? 'is-active' : ''}`}
            onClick={() => switchRoom('certificates', 'gallery')}
          >
            02 · CERTIFICATES ROOM
          </button>
        </div>

        <div className="gui-arrows">
          <button
            type="button"
            className="gui-arrow-btn"
            aria-label="Previous item"
            onClick={() => galleryRef.current?.stepArrow(-1)}
          >
            <ArrowLeft className="gui-arrow-icon" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="gui-arrow-btn"
            aria-label="Next item"
            onClick={() => galleryRef.current?.stepArrow(1)}
          >
            <ArrowRight className="gui-arrow-icon" aria-hidden="true" />
          </button>
        </div>

        <div className="gui-hint">
          <span className="mask-clip">
            <span
              className="mask-line"
              style={{ '--intro-delay': '250ms' } as React.CSSProperties}
            >
              {focusedWork !== null
                ? activeRoom === 'certificates'
                  ? 'Click the frame to open certificate'
                  : 'Click the artwork to open case study'
                : 'Scroll or drag to walk round'}
            </span>
          </span>
          <span className="mask-clip">
            <span
              className="mask-line"
              style={{ '--intro-delay': '310ms' } as React.CSSProperties}
            >
              {focusedWork !== null
                ? 'Esc or click away to step back'
                : activeRoom === 'certificates'
                  ? 'Click any certificate to look closer'
                  : 'Click any work to look closer'}
            </span>
          </span>
        </div>

        <div className="gui-toggle" role="tablist" aria-label="View mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'gallery'}
            className={`gui-toggle-btn ${viewMode === 'gallery' ? 'is-active' : ''}`}
            onClick={() => handleBackToGallery()}
          >
            GALLERY
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'list'}
            className={`gui-toggle-btn ${viewMode === 'list' ? 'is-active' : ''}`}
            onClick={() => handleOpenList()}
          >
            LIST
          </button>
        </div>

        <div className="gui-caption">
          <p className="gui-kicker">
            <span className="mask-clip">
              <span
                className="mask-line"
                style={{ '--intro-delay': '370ms' } as React.CSSProperties}
              >
                {activeRoom === 'certificates'
                  ? 'ROOM 02 · AWARDS, HONORS & CREDENTIALS'
                  : 'ROOM 01 · CONTENT CREATOR & VISUAL / UI-UX'}
              </span>
            </span>
          </p>

          <div className="gui-headline-row">
            <h1 className="gui-hl">
              <span className="mask-clip">
                <span
                  className="mask-line"
                  style={{ '--intro-delay': '430ms' } as React.CSSProperties}
                >
                  {activeRoom === 'certificates'
                    ? 'CERTIFICATES'
                    : PROFILE.headline}
                </span>
              </span>
            </h1>

            <button
              type="button"
              className="gui-enter-link"
              onClick={() => handleOpenList(activeRoom)}
            >
              <span className="mask-clip mask-clip--inline">
                <span
                  className="mask-line"
                  style={{ '--intro-delay': '490ms' } as React.CSSProperties}
                >
                  {activeRoom === 'certificates'
                    ? 'VIEW ALL CERTIFICATES →'
                    : 'VIEW ALL WORKS →'}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 4. Floating Pill */}
      <div
        className={`open-pill ${viewMode === 'gallery' && pill.visible ? 'is-visible' : ''}`}
        style={{ left: `${pill.x}px`, top: `${pill.y}px` }}
        aria-hidden="true"
      >
        {activeRoom === 'certificates' ? 'OPEN CERTIFICATE' : 'OPEN CASE STUDY'}
      </div>

      {/* 5. Case Study / Certificate Detail Page (#page) */}
      <section
        id="page"
        ref={pageElRef}
        className={viewMode === 'page' ? 'is-open' : ''}
        aria-hidden={viewMode !== 'page'}
      >
        <div className="page-grid">
          <div className="page-left">
            <div
              ref={pageImgBoxRef}
              className={`page-print-box ${frameBoxModifier}`}
            >
              <CropImage
                printIndex={currentWork.index}
                room={activeItem.room}
                className="page-print-img"
                style={{ opacity: pageImgVisible ? 1 : 0 }}
                ariaLabel={`${currentWork.title} — ${currentWork.client}`}
              />
            </div>

            <div
              className={`page-meta-row ${detailsVisible ? 'page-details-visible' : 'page-details-hidden'}`}
            >
              <span>
                {String(currentWork.index + 1).padStart(2, '0')} /{' '}
                {String(getRoomItems(activeItem.room).length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="page-meta-room"
                onClick={() =>
                  handleBackToGallery(activeItem.room, currentWork.index)
                }
              >
                <Box className="page-meta-icon" aria-hidden="true" />
                <span>
                  View in{' '}
                  {activeItem.room === 'certificates'
                    ? 'certificates room'
                    : 'portfolio room'}
                </span>
              </button>
              <button
                type="button"
                className="page-meta-save"
                onClick={() =>
                  toggleSaveItem(activeItem.room, currentWork.index)
                }
                aria-label={isSaved ? 'Remove from saved' : 'Save item'}
              >
                <Bookmark
                  className="page-meta-icon"
                  fill={isSaved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div
            className={`page-right ${detailsVisible ? 'page-details-visible' : 'page-details-hidden'}`}
          >
            <h2 className="page-title">{currentWork.title}</h2>
            <p className="page-artist">
              {currentWork.role} — {currentWork.client}
            </p>
            <p className="page-desc">{currentWork.description}</p>
            <p className="page-price">
              {currentWork.year} · {currentWork.discipline}
            </p>
            <p className="page-tax">
              {PROFILE.name} ·{' '}
              {activeItem.room === 'certificates'
                ? 'Verified CV Credential & Award Record.'
                : `${PROFILE.education.degree}, ${PROFILE.education.school}.`}
            </p>

            <div className="opt-groups">
              <div>
                <div className="opt-label">
                  <span>
                    {activeItem.room === 'certificates'
                      ? 'Highlights'
                      : 'Deliverables'}
                  </span>
                  <span className="opt-val">{selectedDeliverable}</span>
                </div>
                <div className="opt-chips">
                  {currentWork.deliverables.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`opt-chip ${selectedDeliverable === opt ? 'is-selected' : ''}`}
                      onClick={() => setSelectedDeliverable(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="opt-label">
                  <span>
                    {activeItem.room === 'certificates'
                      ? 'Capabilities'
                      : 'Tools'}
                  </span>
                  <span className="opt-val">{selectedTool}</span>
                </div>
                <div className="opt-chips">
                  {currentWork.tools.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`opt-chip ${selectedTool === opt ? 'is-selected' : ''}`}
                      onClick={() => setSelectedTool(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="opt-label">
                  <span>
                    {activeItem.room === 'certificates' ? 'Issuer' : 'Role Scope'}
                  </span>
                  <span className="opt-val">{selectedScope}</span>
                </div>
                <div className="opt-chips">
                  {currentWork.scopes.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`opt-chip ${selectedScope === opt ? 'is-selected' : ''}`}
                      onClick={() => setSelectedScope(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="opt-label">
                  <span>Presentation</span>
                  <span className="opt-val">{selectedFrame}</span>
                </div>
                <div className="frame-chips">
                  {PRESENTATION_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`frame-chip ${selectedFrame === opt.id ? 'is-selected' : ''}`}
                      onClick={() => setSelectedFrame(opt.id)}
                    >
                      <CropImage
                        printIndex={currentWork.index}
                        room={activeItem.room}
                        className={`frame-thumb ${opt.ringClass}`}
                      />
                      <span className="frame-chip-label">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              {currentWork.relatedLinks && currentWork.relatedLinks.length > 0 && (
                <div>
                  <div className="opt-label">
                    <span>
                      {activeItem.room === 'certificates'
                        ? 'Verification & Links'
                        : 'Content Calendars & Files'}
                    </span>
                    <span className="opt-val">
                      {currentWork.relatedLinks.length} links
                    </span>
                  </div>
                  <div className="opt-chips">
                    {currentWork.relatedLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="opt-chip"
                        style={{ gap: '6px' }}
                      >
                        <span>{link.label}</span>
                        <ExternalLink
                          size={11}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="buy-row" style={{ flexWrap: 'wrap' }}>
              <a
                href={currentWork.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="qty-box"
                style={{ width: 'auto', padding: '0 14px', gap: '7px' }}
              >
                <ExternalLink size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>DRIVE FILE</span>
              </a>

              <button
                type="button"
                className="qty-box"
                style={{ width: 'auto', padding: '0 14px', gap: '7px' }}
                onClick={() => setActiveModal('cv')}
              >
                <FileText size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>VIEW CV</span>
              </button>

              <button
                type="button"
                className="add-bag-btn"
                onClick={handleAddToBrief}
              >
                SHORTLIST FOR INQUIRY
              </button>
            </div>

            <div className="accordions">
              {PORTFOLIO_ACCORDIONS.map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div
                    key={item.id}
                    className={`acc-row ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="acc-trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenAccordion((prev) =>
                          prev === item.id ? null : item.id,
                        )
                      }
                    >
                      <span>{item.title}</span>
                      <span className="acc-plus" aria-hidden="true">
                        +
                      </span>
                    </button>
                    <div className="acc-body-wrap">
                      <div className="acc-body-inner">
                        <p className="acc-body">{getAccordionBody(item.id)}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className={`collection-band ${detailsVisible ? 'page-details-visible' : 'page-details-hidden'}`}
        >
          <h3 className="collection-heading">
            {activeItem.room === 'certificates'
              ? 'MORE CERTIFICATES & AWARDS'
              : 'EXPLORE MORE WORKS'}
          </h3>
          <div className="collection-row">
            {relatedItems.map((item) => (
              <button
                key={`${item.room}:${item.index}`}
                type="button"
                className="print-card"
                onClick={(e) => handleCardClick(item.room, item.index, e)}
              >
                <CropImage
                  printIndex={item.index}
                  room={item.room}
                  className="print-card-img-wrap"
                  ariaLabel={item.title}
                />
                <span className="print-card-title">{item.title}</span>
                <span className="print-card-artist">{item.client}</span>
                <span className="print-card-price">
                  {item.year} · {item.discipline}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. List View */}
      <section
        id="list"
        className={viewMode === 'list' ? 'is-open' : ''}
        aria-hidden={viewMode !== 'list'}
      >
        <div className="list-header-row">
          <h2 className="list-heading">
            {activeRoom === 'certificates'
              ? 'CLARICE DORIEN — CERTIFICATES & AWARDS'
              : 'CLARICE DORIEN — PORTFOLIO WORKS'}
          </h2>
          <div
            className="list-tabs"
            role="tablist"
            aria-label="Filter list by room"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeRoom === 'portfolio'}
              className={`gui-room-btn ${activeRoom === 'portfolio' ? 'is-active' : ''}`}
              onClick={() => setActiveRoom('portfolio')}
            >
              PORTFOLIO ({WORKS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeRoom === 'certificates'}
              className={`gui-room-btn ${activeRoom === 'certificates' ? 'is-active' : ''}`}
              onClick={() => setActiveRoom('certificates')}
            >
              CERTIFICATES ({CERTIFICATES.length})
            </button>
          </div>
        </div>

        <div className="list-grid">
          {listItems.map((item) => (
            <button
              key={`${item.room}:${item.index}`}
              type="button"
              className="print-card"
              onClick={(e) => handleCardClick(item.room, item.index, e)}
            >
              <CropImage
                printIndex={item.index}
                room={item.room}
                className="print-card-img-wrap"
                ariaLabel={item.title}
              />
              <span className="print-card-title">{item.title}</span>
              <span className="print-card-artist">{item.client}</span>
              <span className="print-card-price">
                {item.year} · {item.discipline}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Flyer overlay during open-item transition */}
      {flyer && (
        <div
          ref={flyerElRef}
          className="flyer"
          style={{
            left: `${flyer.targetRect.left}px`,
            top: `${flyer.targetRect.top}px`,
            width: `${flyer.targetRect.width}px`,
            height: `${flyer.targetRect.height}px`,
          }}
        >
          <CropImage
            printIndex={flyer.printIndex}
            room={flyer.room}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      )}

      {/* 7. Project Shortlist / Inquiry Drawer */}
      <div
        className={`drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`drawer ${drawerOpen ? 'is-open' : ''}`}
        aria-label="Project shortlist"
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-header">
          <h2 className="drawer-title">PROJECT BRIEF</h2>
          <button
            type="button"
            className="drawer-close"
            aria-label="Close shortlist"
            onClick={() => setDrawerOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="drawer-items">
          {briefItems.length === 0 ? (
            <p className="drawer-empty">NO ITEMS SHORTLISTED YET</p>
          ) : (
            briefItems.map((item) => {
              const w = getRoomItems(item.room)[item.index];
              const isEntering = enteringKey === item.key;
              return (
                <div
                  key={item.key}
                  className={`drawer-item ${isEntering ? 'is-entering' : ''}`}
                >
                  <CropImage
                    printIndex={item.index}
                    room={item.room}
                    className="drawer-item-thumb"
                    ariaLabel={w.title}
                  />
                  <div className="drawer-item-info">
                    <p className="drawer-item-title">{w.title}</p>
                    <p className="drawer-item-artist">
                      {w.client} ·{' '}
                      {item.room === 'certificates' ? 'Certificate' : 'Portfolio'}
                    </p>
                    <p className="drawer-item-size">{item.scope}</p>
                    <div className="drawer-item-actions">
                      <button
                        type="button"
                        style={{
                          fontFamily: 'var(--mono)',
                          fontSize: '11px',
                          textDecoration: 'underline',
                        }}
                        onClick={() => {
                          setDrawerOpen(false);
                          openItemWithFlyer(item.room, w.index, null);
                        }}
                      >
                        OPEN ITEM
                      </button>
                      <button
                        type="button"
                        className="drawer-trash"
                        aria-label={`Remove ${w.title}`}
                        onClick={() => removeBriefItem(item.key)}
                      >
                        <Trash2 size={15} strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="drawer-footer">
          {inquiryNotice && (
            <div className="drawer-order-msg">{inquiryNotice}</div>
          )}
          <div className="drawer-sub-row">
            <span>Selected References</span>
            <span className="drawer-sub-val">{briefCount} items</span>
          </div>
          <a
            className="drawer-checkout"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
              'Design & Content Inquiry — Clarice Dorien Portfolio',
            )}&body=${encodeURIComponent(
              briefItems.length > 0
                ? `Hi Clarice,\n\nI would love to collaborate regarding:\n${briefItems
                    .map(
                      (i) =>
                        `- ${getRoomItems(i.room)[i.index].title} (${i.scope})`,
                    )
                    .join('\n')}\n\nBest regards,`
                : 'Hi Clarice,\n\nI reviewed your design portfolio and would love to discuss a collaboration.',
            )}`}
            onClick={() => {
              setInquiryNotice(
                `Prepared email inquiry to ${PROFILE.email} (${PROFILE.phone}).`,
              );
            }}
          >
            CONTACT CLARICE →
          </a>
        </div>
      </aside>

      {/* Modals for About, Experience, Contact, CV PDF, Search, Saved */}
      {activeModal && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-panel"
            style={
              activeModal === 'cv'
                ? { maxWidth: '820px', width: '94vw' }
                : activeModal === 'experience'
                  ? { maxWidth: '680px' }
                  : undefined
            }
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 className="modal-title">
                {activeModal === 'search' && 'SEARCH PORTFOLIO & CERTIFICATES'}
                {activeModal === 'about' && 'ABOUT CLARICE DORIEN'}
                {activeModal === 'experience' && 'EXPERIENCE & AWARDS'}
                {activeModal === 'contact' && 'CONTACT & LINKS'}
                {activeModal === 'saved' && 'SAVED ITEMS'}
                {activeModal === 'cv' && 'CURRICULUM VITAE (PDF)'}
              </h2>
              <button
                type="button"
                className="drawer-close"
                aria-label="Close modal"
                onClick={() => setActiveModal(null)}
              >
                ×
              </button>
            </div>

            {activeModal === 'search' && (
              <>
                <input
                  type="search"
                  autoFocus
                  className="search-input"
                  placeholder="Search projects, certificates, Credly, Figma, CapCut…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="search-results">
                  {filteredSearchItems.map((w) => (
                    <button
                      key={`${w.room}:${w.index}`}
                      type="button"
                      className="search-result-btn"
                      onClick={() => {
                        setActiveModal(null);
                        openItemWithFlyer(w.room, w.index, null);
                      }}
                    >
                      <CropImage
                        printIndex={w.index}
                        room={w.room}
                        style={{
                          width: '48px',
                          aspectRatio: '3 / 4',
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: 500 }}>{w.title}</div>
                        <div
                          style={{
                            fontStyle: 'italic',
                            color: 'var(--ink-60)',
                            fontSize: '14px',
                          }}
                        >
                          {w.client} · {w.year} ·{' '}
                          {w.room === 'certificates'
                            ? 'Certificates Room'
                            : 'Portfolio Room'}
                        </div>
                      </div>
                    </button>
                  ))}
                  {filteredSearchItems.length === 0 && (
                    <p
                      style={{
                        fontFamily: 'var(--mono)',
                        fontSize: '11px',
                        color: 'var(--ink-60)',
                      }}
                    >
                      No works or certificates matched "{searchQuery}".
                    </p>
                  )}
                </div>
              </>
            )}

            {activeModal === 'about' && (
              <div style={{ lineHeight: 1.6, fontSize: '15px' }}>
                <p
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-60)',
                    marginTop: 0,
                  }}
                >
                  {PROFILE.role.toUpperCase()} · {PROFILE.location.toUpperCase()}
                </p>
                <p>{PROFILE.summary}</p>

                <div
                  style={{
                    borderTop: '1px solid var(--ink-15)',
                    paddingTop: '14px',
                    marginTop: '16px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--mono)',
                      fontSize: '11px',
                      letterSpacing: '0.08em',
                      marginBottom: '6px',
                    }}
                  >
                    EDUCATION
                  </div>
                  <div style={{ fontWeight: 500 }}>
                    {PROFILE.education.degree} — {PROFILE.education.school}
                  </div>
                  <div style={{ color: 'var(--ink-60)', fontSize: '14px' }}>
                    {PROFILE.education.graduation}
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--ink-15)',
                    paddingTop: '14px',
                    marginTop: '14px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--mono)',
                      fontSize: '11px',
                      letterSpacing: '0.08em',
                      marginBottom: '6px',
                    }}
                  >
                    EXPERTISE &amp; TOOLS
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: '14px' }}>
                    {PROFILE.expertise.join(' · ')}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '14px',
                      color: 'var(--ink-60)',
                    }}
                  >
                    Tools: {PROFILE.tools.join(', ')}
                  </p>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--ink-15)',
                    paddingTop: '14px',
                    marginTop: '14px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--mono)',
                      fontSize: '11px',
                      letterSpacing: '0.08em',
                      marginBottom: '6px',
                    }}
                  >
                    LANGUAGES
                  </div>
                  <p style={{ margin: 0, fontSize: '14px' }}>
                    {PROFILE.languages.join(' · ')}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '12px',
                    marginTop: '20px',
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    type="button"
                    className="add-bag-btn"
                    style={{ height: '42px', padding: '0 18px', flex: 'none' }}
                    onClick={() => setActiveModal('cv')}
                  >
                    PREVIEW CV PDF
                  </button>
                  <a
                    href={CV_PDF_URL}
                    download="CV-Clarice-Dorien.pdf"
                    className="opt-chip"
                    style={{ height: '42px', gap: '8px' }}
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>
            )}

            {activeModal === 'experience' && (
              <div style={{ lineHeight: 1.55, fontSize: '14.5px' }}>
                <div
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-60)',
                    marginBottom: '10px',
                  }}
                >
                  WORK EXPERIENCE
                </div>
                {WORK_EXPERIENCE.map((item) => (
                  <div
                    key={`${item.role}-${item.org}`}
                    style={{
                      paddingBottom: '12px',
                      marginBottom: '12px',
                      borderBottom: '1px solid var(--ink-15)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '12px',
                        fontWeight: 500,
                      }}
                    >
                      <span>{item.role}</span>
                      <span
                        style={{
                          fontFamily: 'var(--mono)',
                          fontSize: '11px',
                          color: 'var(--ink-60)',
                          flexShrink: 0,
                        }}
                      >
                        {item.period}
                      </span>
                    </div>
                    <div
                      style={{
                        fontStyle: 'italic',
                        color: 'var(--ink-60)',
                        marginBottom: '6px',
                      }}
                    >
                      {item.org}
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px' }}>
                      {item.bullets.map((b) => (
                        <li key={b} style={{ marginBottom: '3px' }}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-60)',
                    marginTop: '18px',
                    marginBottom: '10px',
                  }}
                >
                  ORGANIZATIONAL EXPERIENCE
                </div>
                {ORG_EXPERIENCE.map((item) => (
                  <div
                    key={`${item.role}-${item.org}`}
                    style={{
                      paddingBottom: '12px',
                      marginBottom: '12px',
                      borderBottom: '1px solid var(--ink-15)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '12px',
                        fontWeight: 500,
                      }}
                    >
                      <span>{item.role}</span>
                      <span
                        style={{
                          fontFamily: 'var(--mono)',
                          fontSize: '11px',
                          color: 'var(--ink-60)',
                          flexShrink: 0,
                        }}
                      >
                        {item.period}
                      </span>
                    </div>
                    <div
                      style={{
                        fontStyle: 'italic',
                        color: 'var(--ink-60)',
                        marginBottom: '6px',
                      }}
                    >
                      {item.org}
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px' }}>
                      {item.bullets.map((b) => (
                        <li key={b} style={{ marginBottom: '3px' }}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-60)',
                    marginTop: '18px',
                    marginBottom: '10px',
                  }}
                >
                  AWARDS &amp; ACHIEVEMENTS
                </div>
                {AWARDS.map((a) => (
                  <div key={a.title} style={{ marginBottom: '8px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontWeight: 500,
                      }}
                    >
                      <span>{a.title}</span>
                      <span
                        style={{
                          fontFamily: 'var(--mono)',
                          fontSize: '11px',
                          color: 'var(--ink-60)',
                        }}
                      >
                        {a.date}
                      </span>
                    </div>
                    <div style={{ color: 'var(--ink-60)' }}>{a.detail}</div>
                  </div>
                ))}
                <div
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    color: 'var(--ink-60)',
                    marginTop: '18px',
                    marginBottom: '10px',
                  }}
                >
                  CONTENT CALENDARS, TRACKS &amp; LIVE DRIVE LINKS
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '6px',
                  }}
                >
                  {SOCIAL_MEDIA_CALENDARS.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opt-chip"
                      style={{ height: '32px', gap: '6px' }}
                    >
                      <span>{link.label}</span>
                      <ExternalLink
                        size={11}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {activeModal === 'contact' && (
              <div style={{ lineHeight: 1.65, fontSize: '15px' }}>
                <p style={{ marginTop: 0 }}>
                  Open for freelance visual design, UI/UX web &amp; mobile
                  prototyping, content creation, and social media collaborations.
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    margin: '18px 0',
                  }}
                >
                  <a
                    href={`mailto:${PROFILE.email}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                  >
                    <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <a
                    href="tel:+6287890683797"
                    style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                  >
                    <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                  >
                    <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <a
                    href={CV_PDF_URL}
                    download="CV-Clarice-Dorien.pdf"
                    className="add-bag-btn"
                    style={{
                      height: '42px',
                      padding: '0 18px',
                      flex: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>DOWNLOAD CV (PDF)</span>
                  </a>
                  <a
                    href={DRIVE_FOLDER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opt-chip"
                    style={{ height: '42px', gap: '6px' }}
                  >
                    <ExternalLink size={13} aria-hidden="true" />
                    <span>Google Drive Portfolio</span>
                  </a>
                  <button
                    type="button"
                    className="opt-chip"
                    style={{ height: '42px' }}
                    onClick={() => setActiveModal('cv')}
                  >
                    Preview CV Inline
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'cv' && (
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--mono)',
                      fontSize: '11px',
                      color: 'var(--ink-60)',
                    }}
                  >
                    CV-CLARICE-DORIEN.PDF
                  </span>
                  <a
                    href={CV_PDF_URL}
                    download="CV-Clarice-Dorien.pdf"
                    className="opt-chip"
                    style={{ height: '32px', gap: '6px' }}
                  >
                    <Download size={13} aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
                <PdfCanvasViewer url={CV_PDF_URL} />
              </div>
            )}

            {activeModal === 'saved' && (
              <div className="search-results">
                {savedItems.length === 0 ? (
                  <p
                    style={{
                      fontFamily: 'var(--mono)',
                      fontSize: '11px',
                      color: 'var(--ink-60)',
                    }}
                  >
                    No saved items yet. Bookmark any project or certificate on
                    its detail page.
                  </p>
                ) : (
                  savedItems.map(({ room, index }) => {
                    const w = getRoomItems(room)[index];
                    return (
                      <button
                        key={`${room}:${index}`}
                        type="button"
                        className="search-result-btn"
                        onClick={() => {
                          setActiveModal(null);
                          openItemWithFlyer(room, w.index, null);
                        }}
                      >
                        <CropImage
                          printIndex={w.index}
                          room={room}
                          style={{
                            width: '48px',
                            aspectRatio: '3 / 4',
                            flexShrink: 0,
                          }}
                        />
                        <div>
                          <div style={{ fontWeight: 500 }}>{w.title}</div>
                          <div
                            style={{
                              fontStyle: 'italic',
                              color: 'var(--ink-60)',
                              fontSize: '14px',
                            }}
                          >
                            {w.client} ·{' '}
                            {room === 'certificates'
                              ? 'Certificates Room'
                              : 'Portfolio Room'}
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
