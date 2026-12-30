import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "headline": z.string(),
        "headlineAccent": z.string(),
        "subheadline": z.string(),
        "cta1": z.string(),
        "cta2": z.string()
      }),
      "services": z.object({
        "sectionLabel": z.string(),
        "headline": z.string(),
        "subheadline": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "network": z.object({
        "sectionLabel": z.string(),
        "headline": z.string(),
        "subheadline": z.string(),
        "channels": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "descriptor": z.string(),
          "accentColor": z.string()
        }))
      }),
      "experience": z.object({
        "sectionLabel": z.string(),
        "headline": z.string(),
        "body": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        })),
        "capabilities": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        }))
      }),
      "leadership": z.object({
        "sectionLabel": z.string(),
        "headline": z.string(),
        "subheadline": z.string(),
        "founders": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "title": z.string(),
          "focus": z.string(),
          "bio": z.string(),
          "responsibilities": z.array(z.string()),
          "statement": z.string()
        }))
      }),
      "cta": z.object({
        "headline": z.string(),
        "subheadline": z.string(),
        "buttonLabel": z.string()
      })
    }),
    about: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "story": z.object({
        "sectionLabel": z.string(),
        "headline": z.string(),
        "paragraphs": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        }))
      }),
      "mission": z.object({
        "sectionLabel": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "text": z.string()
        }))
      }),
      "values": z.object({
        "sectionLabel": z.string(),
        "headline": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "presence": z.object({
        "sectionLabel": z.string(),
        "headline": z.string(),
        "body": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        })),
        "stats": z.array(z.object({
          "id": z.string(),
          "value": z.string(),
          "label": z.string()
        }))
      }),
      "cta": z.object({
        "headline": z.string(),
        "subheadline": z.string(),
        "buttonLabel": z.string()
      })
    }),
    leadership: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "founders": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "title": z.string(),
        "focus": z.string(),
        "photo": z.string(),
        "photoAlt": z.string(),
        "bio": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        })),
        "responsibilities": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        })),
        "statement": z.string()
      })),
      "cta": z.object({
        "headline": z.string(),
        "subheadline": z.string(),
        "buttonLabel": z.string()
      })
    }),
    portfolio: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "categories": z.array(z.object({
        "id": z.string(),
        "label": z.string()
      })),
      "projects": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "category": z.string(),
        "categoryLabel": z.string(),
        "type": z.string(),
        "description": z.string(),
        "tags": z.array(z.string())
      })),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      })),
      "cta": z.object({
        "headline": z.string(),
        "subheadline": z.string(),
        "buttonLabel": z.string()
      })
    }),
    contact: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "offices": z.array(z.object({
        "id": z.string(),
        "region": z.string(),
        "city": z.string(),
        "address": z.string(),
        "phone": z.string(),
        "email": z.string()
      })),
      "general": z.object({
        "email": z.string(),
        "phone": z.string(),
        "whatsapp": z.string()
      }),
      "social": z.array(z.object({
        "id": z.string(),
        "platform": z.string(),
        "handle": z.string(),
        "url": z.string()
      })),
      "form": z.object({
        "headline": z.string(),
        "subheadline": z.string(),
        "services": z.array(z.string()),
        "successMessage": z.string(),
        "whatsappLabel": z.string()
      })
    })
  }
};
export type Schemas = typeof schemas;